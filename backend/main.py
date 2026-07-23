import os
import io
import numpy as np
import hashlib
import requests
from PIL import Image
from fastapi import FastAPI, UploadFile, File, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session

# Import tensorflow without verbose logging
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'
import tensorflow as tf

from . import models, schemas, database

# Create tables
models.Base.metadata.create_all(bind=database.engine)

def hash_pw(password: str) -> str:
    return hashlib.sha256(password.encode('utf-8')).hexdigest()

# Seed admin user if it doesn't exist
db = database.SessionLocal()
try:
    admin_exists = db.query(models.User).filter(models.User.username == "admin").first()
    if not admin_exists:
        new_admin = models.User(
            username="admin",
            password=hash_pw("admin")
        )
        db.add(new_admin)
        db.commit()
        print("Seeded default admin user account.")
except Exception as e:
    print(f"Error seeding admin user: {e}")
finally:
    db.close()

app = FastAPI(title="Mango Disease Detection & Forum API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the custom disease model
MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "Model", "modele_mangue_final.h5")
model = None

try:
    if os.path.exists(MODEL_PATH):
        model = tf.keras.models.load_model(MODEL_PATH)
        print("Custom Keras model loaded successfully!")
    else:
        print(f"Warning: Model file not found at {MODEL_PATH}")
except Exception as e:
    print(f"Error loading custom model: {e}")

# Load a pre-trained ImageNet model for mango validation (requires no training)
validation_model = None
try:
    validation_model = tf.keras.applications.MobileNetV2(weights='imagenet')
    print("ImageNet validation model loaded successfully!")
except Exception as e:
    print(f"Warning: Could not load ImageNet validation model: {e}")

# Classes mapping
CLASSES = ['Alternaria', 'Anthracnose', 'Black Mould Rot', 'Healthy', 'Stem end Rot']

DISEASE_INFO = {
    'Alternaria': {
        'name': 'Alternariose',
        'description': 'Maladie fongique causée par le champignon Alternaria alternata, provoquant des taches noires ou marron foncé sur la peau.',
        'advice': 'Éviter de blesser les fruits lors de la récolte, éliminer les résidus de culture et appliquer un fongicide homologué.'
    },
    'Anthracnose': {
        'name': 'Anthracnose',
        'description': 'Maladie causée par Colletotrichum gloeosporioides. Elle se manifeste par de petites taches noires qui s\'étendent rapidement en conditions humides.',
        'advice': 'Tailler régulièrement pour aérer la canopée, récolter par temps sec et stocker dans un endroit bien ventilé.'
    },
    'Black Mould Rot': {
        'name': 'Pourriture noire (Moisissure noire)',
        'description': 'Causée par Aspergillus niger. Elle provoque un ramollissement du fruit avec l\'apparition de moisissures poudreuses noires.',
        'advice': 'Assurer une bonne ventilation pendant le transport et le stockage, et maintenir des températures de stockage fraîches.'
    },
    'Healthy': {
        'name': 'Mangue Saine',
        'description': 'La mangue ne présente aucun symptôme visible de maladie fongique ou bactérienne.',
        'advice': 'Continuer d\'appliquer les bonnes pratiques d\'entretien et de récolte pour préserver la qualité.'
    },
    'Stem end Rot': {
        'name': 'Pourriture pédonculaire (Stem end Rot)',
        'description': 'Maladie de conservation affectant la base du fruit (près de la tige), entraînant un noircissement et un ramollissement rapide.',
        'advice': 'Récolter en conservant un morceau de pédoncule (2-3 cm) pour empêcher l\'entrée des champignons, et refroidir rapidement après récolte.'
    }
}

@app.get("/api/health")
def health_check():
    return {"status": "ok", "model_loaded": model is not None}

# Audio TTS Proxy to bypass CORS / Hotlinking blocks on Google Translate TTS
@app.get("/api/tts")
def get_tts(text: str):
    url = f"https://translate.google.com/translate_tts?ie=UTF-8&tl=wo&client=tw-ob&q={text}"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.0.0 Safari/537.36"
    }
    try:
        response = requests.get(url, headers=headers, stream=True)
        if response.status_code != 200:
            raise HTTPException(status_code=500, detail="Erreur de génération audio de l'API externe")
        
        return StreamingResponse(
            response.iter_content(chunk_size=2048),
            media_type="audio/mpeg"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Échec de récupération audio : {e}")

# Auth endpoints
@app.post("/api/register", response_model=schemas.UserResponse)
def register(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Ce nom d'utilisateur est déjà pris.")
    
    new_user = models.User(
        username=user.username,
        password=hash_pw(user.password)
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/api/login", response_model=schemas.UserResponse)
def login(user: schemas.UserLogin, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(
        models.User.username == user.username,
        models.User.password == hash_pw(user.password)
    ).first()
    
    if not db_user:
        raise HTTPException(status_code=400, detail="Nom d'utilisateur ou mot de passe incorrect.")
    return db_user

@app.post("/api/predict")
async def predict(file: UploadFile = File(...), db: Session = Depends(database.get_db)):
    if model is None:
        raise HTTPException(status_code=500, detail="Modèle TensorFlow non disponible sur le serveur.")
    
    try:
        # Read and open image
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert('RGB')
        
        # Resize to expected shape (224, 224)
        image_resized = image.resize((224, 224))
        img_array = np.array(image_resized, dtype=np.float32)
        img_array_expanded = np.expand_dims(img_array, axis=0)
        
        # 1. Grayscale/Document Check
        rgb_std = np.std(img_array, axis=-1)
        mean_rgb_std = np.mean(rgb_std)
        
        if mean_rgb_std < 6.0:
            raise HTTPException(
                status_code=400,
                detail="L'image fournie semble être textuelle ou en noir et blanc. Veuillez soumettre une vraie photo couleur de mangue."
            )
        
        # 2. ImageNet Validation Check
        if validation_model is not None:
            img_for_val = (img_array_expanded / 127.5) - 1.0
            val_preds = validation_model.predict(img_for_val)
            decoded_val = tf.keras.applications.mobilenet_v2.decode_predictions(val_preds, top=5)[0]
            
            print("DECODED IMAGENET PREDICTIONS:", decoded_val)
            
            predicted_objects = [pred[1].lower() for pred in decoded_val]
            
            document_keywords = ['web_site', 'menu', 'envelope', 'comic_book', 'book_jacket', 'packet', 'paper_towel', 'screen', 'monitor', 'handwriter', 'desktop', 'printer', 'crossword', 'rule', 'binder', 'clipboard', 'slide_rule']
            is_document = any(any(kw in obj for kw in document_keywords) for obj in predicted_objects[:3])
            
            plant_fruit_keywords = ['mango', 'fruit', 'banana', 'orange', 'lemon', 'fig', 'pineapple', 'custard_apple', 'strawberry', 'acorn', 'zucchini', 'cucumber', 'leaf', 'buckeye', 'earthstar', 'head_cabbage', 'broccoli', 'acorn_squash', 'butternut_squash', 'tree', 'pot', 'greenhouse']
            has_fruit_keyword = any(any(kw in obj for kw in plant_fruit_keywords) for obj in predicted_objects)
            
            if is_document or (not has_fruit_keyword and decoded_val[0][2] > 0.25):
                raise HTTPException(
                    status_code=400,
                    detail="L'image fournie ne semble pas contenir de fruit de mangue ou de plante. Veuillez envoyer une photo claire."
                )

        # Run custom disease prediction
        predictions = model.predict(img_array_expanded)
        score = predictions[0]
        
        best_class_idx = np.argmax(score)
        confidence = float(score[best_class_idx])
        predicted_class = CLASSES[best_class_idx]
        
        info = DISEASE_INFO.get(predicted_class, {
            'name': predicted_class,
            'description': 'Aucune description disponible.',
            'advice': 'Aucun conseil disponible.'
        })
        
        # Log prediction to database
        try:
            new_pred_record = models.PredictionRecord(disease_label=predicted_class)
            db.add(new_pred_record)
            db.commit()
        except Exception as db_err:
            print(f"Error logging prediction: {db_err}")

        return {
            "prediction": predicted_class,
            "label": info['name'],
            "confidence": confidence,
            "description": info['description'],
            "advice": info['advice']
        }
        
    except HTTPException as he:
        raise he
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Erreur de traitement d'image: {e}")

# Forum routes
@app.get("/api/posts", response_model=list[schemas.PostResponse])
def get_posts(db: Session = Depends(database.get_db)):
    posts = db.query(models.Post).order_by(models.Post.created_at.desc()).all()
    return posts

@app.post("/api/posts", response_model=schemas.PostResponse)
def create_post(post: schemas.PostCreate, db: Session = Depends(database.get_db)):
    db_post = models.Post(
        title=post.title,
        content=post.content,
        author=post.author,
        category=post.category,
        audio=post.audio # Save optional base64 audio message
    )
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post

@app.post("/api/posts/{post_id}/comments", response_model=schemas.CommentResponse)
def create_comment(post_id: int, comment: schemas.CommentCreate, db: Session = Depends(database.get_db)):
    post = db.query(models.Post).filter(models.Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Publication non trouvée")
    
    db_comment = models.Comment(
        post_id=post_id,
        content=comment.content,
        author=comment.author
    )
    db.add(db_comment)
    db.commit()
    db.refresh(db_comment)
    return db_comment

# Admin Dashboard Endpoints
@app.get("/api/admin/stats")
def get_admin_stats(db: Session = Depends(database.get_db)):
    users_count = db.query(models.User).count()
    posts_count = db.query(models.Post).count()
    comments_count = db.query(models.Comment).count()
    
    # Get total predictions log count
    total_preds = db.query(models.PredictionRecord).count()
    
    # Breakdown statistics
    preds_breakdown = {}
    for cl in CLASSES:
        count = db.query(models.PredictionRecord).filter(models.PredictionRecord.disease_label == cl).count()
        preds_breakdown[cl] = count

    return {
        "users": users_count,
        "posts": posts_count,
        "comments": comments_count,
        "total_predictions": total_preds,
        "predictions_breakdown": preds_breakdown
    }

@app.get("/api/users", response_model=list[schemas.UserResponse])
def get_users(db: Session = Depends(database.get_db)):
    return db.query(models.User).all()

@app.delete("/api/posts/{post_id}")
def delete_post(post_id: int, db: Session = Depends(database.get_db)):
    post = db.query(models.Post).filter(models.Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Publication non trouvée")
    db.delete(post)
    db.commit()
    return {"message": "Publication supprimée avec succès"}

@app.delete("/api/users/{user_id}")
def delete_user(user_id: int, db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="Utilisateur non trouvé")
    db.delete(user)
    db.commit()
    return {"message": "Utilisateur supprimé avec succès"}

from fastapi.staticfiles import StaticFiles
frontend_dist_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "frontend", "dist")
if os.path.exists(frontend_dist_path):
    app.mount("/", StaticFiles(directory=frontend_dist_path, html=True), name="frontend")
