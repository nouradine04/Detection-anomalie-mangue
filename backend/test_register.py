from backend import models, database, main

db = database.SessionLocal()
try:
    test_user = models.User(username="testuser", password=main.hash_pw("testpass"))
    db.add(test_user)
    db.commit()
    print("Direct DB registration works!")
    db.delete(test_user)
    db.commit()
    print("Direct DB cleanup works!")
except Exception as e:
    print("DB error:", e)
finally:
    db.close()
