import os
from dotenv import load_dotenv

load_dotenv()

class PocketBaseConfig:
    #Atributos de clase PocketBaseConfig
    #conexion a PB
    PB_URL = os.getenv('PB_URL', 'http://http://127.0.0.1:8090')
    PB_ADMIN_PASSWORD = os.getenv('PB_ADMIN_PASSWORD')
    PB_ADMIN_EMAIL = os.getenv('PB_ADMIN')

    # Colecciones
    COLLECTION_DUENOS = os.getenv('COLLECTION_DUENOS', 'duenos')
    COLLECTION_VETERINARIOS = os.getenv('COLLECTION_VETERINARIOS', 'veterinarios')
    COLLECTION_ANIMALES = os.getenv('COLLECTION_ANIMALES', 'animales')
    COLLECTION_CITAS = os.getenv('COLLECTION_CITAS', 'citas')

    @classmethod
    def validar_config(cls):
        """Valida que las variables criticas existan"""
        if not cls.PB_ADMIN_EMAIL:
            raise ValueError("❌ Falta PB_ADMIN_EMAIL en .env")
        if not cls.PB_ADMIN_PASSWORD:
            raise ValueError("❌ Falta PB_ADMIN_PASSWORD en .env")
        if not cls.PB_URL:
            raise ValueError("❌ Falta PB_URL en .env")
        

    @classmethod
    def get_collections(cls):
        """Retorna diccionario con los nombres de colecciones"""
        """Util para evitar harcodear"""
        return {
            'duenos': cls.COLLECTION_DUENOS,
            'veterinarios': cls.COLLECTION_VETERINARIOS,
            'animales': cls.COLLECTION_ANIMALES,
            'citas': cls.COLLECTION_CITAS
        }