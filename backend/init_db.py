import database
import models

def init():
    print("Dropping existing tables...")
    models.Base.metadata.drop_all(bind=database.engine)
    print("Creating new tables...")
    models.Base.metadata.create_all(bind=database.engine)
    print("Done!")

if __name__ == "__main__":
    init()
