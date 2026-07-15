import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class Config:
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

    GENERATED_FOLDER = "generated_images"

    MAX_CONTENT_LENGTH = 16 * 1024 * 1024