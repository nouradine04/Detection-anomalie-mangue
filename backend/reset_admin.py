import hashlib
import datetime
from backend import models, database

def hash_pw(password: str) -> str:
    return hashlib.sha256(password.encode('utf-8')).hexdigest()

# Ensure tables exist
models.Base.metadata.create_all(bind=database.engine)

db = database.SessionLocal()
try:
    # 1. Reset Admin User
    admin = db.query(models.User).filter(models.User.username == "admin").first()
    if admin:
        db.delete(admin)
        db.commit()
        print("Deleted existing admin user.")
    
    new_admin = models.User(
        username="admin",
        password=hash_pw("admin")
    )
    db.add(new_admin)
    db.commit()
    print("Successfully reset and seeded 'admin' with password 'admin'!")

    # 2. Seed Example Forum Posts if empty
    posts_count = db.query(models.Post).count()
    if posts_count == 0:
        p1 = models.Post(
            title="Lutte contre les mouches des fruits sur les mangues Kent",
            content="Bonjour à tous, j'ai remarqué de petites piqûres sombres sur mes fruits Kent dans mes vergers de Pout. Que me conseillez-vous de faire avant le début de la récolte en juin ?",
            author="Modou Sow",
            category="Général"
        )
        p2 = models.Post(
            title="Pourriture noire après récolte lors du transport de Casamance",
            content="Bonjour les experts, nous rencontrons beaucoup de pertes sur nos mangues lors du transport en camion de Ziguinchor vers Dakar. Les fruits ramollissent et se couvrent de moisissure noire en quelques jours.",
            author="Aminata Diallo",
            category="Général"
        )
        p3 = models.Post(
            title="Remède traditionnel aux feuilles de Neem pour l'Anthracnose",
            content="Chers arboriculteurs, pour traiter l'Anthracnose de façon 100% biologique au Sénégal, faites macérer 1 kg de feuilles de Neem broyées dans 10 litres d'eau pendant 24 heures, puis pulvérisez les feuilles et fruits de vos manguiers toutes les deux semaines.",
            author="Dr. Ousmane Diop",
            category="Général"
        )
        db.add_all([p1, p2, p3])
        db.commit()
        
        # Add a comment to the first post
        db.refresh(p1)
        c1 = models.Comment(
            post_id=p1.id,
            content="Bonjour Modou, je te conseille de suspendre des pièges à phéromones (méthyleugénol) à hauteur d'homme dans les zones ombragées de ton verger dès maintenant.",
            author="Dr. Ousmane Diop"
        )
        db.add(c1)
        db.commit()
        print("Successfully seeded 3 forum discussions and comments!")
    else:
        print("Forum already contains posts. Skipping seed.")
        
except Exception as e:
    print(f"Error resetting database: {e}")
finally:
    db.close()
