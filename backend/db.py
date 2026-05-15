import mysql.connector

def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="pothole_user",
        password="1234",
        database="pothole_db"
    )