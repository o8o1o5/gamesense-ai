from fastapi import FastAPI
from dotenv import load_dotenv
import os

load_dotenv()
app = FastAPI()

@app.get("/")
def root():
  return {"message": f"GameSense AI 피드 백엔드 준비! Steam 키: {os.getenv('STEAM_API_KEY', '없음')}"}