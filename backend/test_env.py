from dotenv import load_dotenv
import os

load_dotenv()
print("Steam API 키:", os.getenv('STEAM_API_KEY'))
print("ITAD API 키:", os.getenv('ITAD_API_KEY'))