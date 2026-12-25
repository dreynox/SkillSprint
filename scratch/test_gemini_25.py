import os
import google.generativeai as genAI
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    print("ERROR: No API key found in .env")
    exit(1)

genAI.configure(api_key=api_key)

print("Using API key from environment.")

try:
    print("\n--- Testing gemini-2.5-flash ---")
    model = genAI.GenerativeModel("gemini-2.5-flash")
    response = model.generate_content("Hello, are you there?")
    print(f"Response: {response.text}")

except Exception as e:
    print(f"\nERROR: {str(e)}")
