from app.github_api import get_github_profile
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os

from app.utils import allowed_file
from app.parser import extract_text_from_pdf
from app.gemini import analyze_with_gemini
from app.config import UPLOAD_FOLDER

app = FastAPI(title="AI CV Analyzer")

# ==========================
# CORS Configuration
# ==========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://ai-cv-analyzer-sandy.vercel.app",
        "https://ai-cv-analyzer-q7n5o7xjh-ashu-projects1.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "AI CV Analyzer Backend Running"
    }


@app.post("/analyze")
async def analyze(
    file: UploadFile = File(...),
    linkedin: str = Form(""),
    github: str = Form(""),
    tableau: str = Form(""),
    powerbi: str = Form("")
):

    if not allowed_file(file.filename):
        return {
            "error": "Only PDF files are allowed."
        }

    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    resume_text = extract_text_from_pdf(file_path)

    github_data = get_github_profile(github)

    print("=" * 60)
    print("GitHub URL received:", github)
    print("GitHub Data:", github_data)
    print("=" * 60)

    if github_data:
        resume_text += f"""

GitHub Profile

Name: {github_data['name']}
Bio: {github_data['bio']}
Repositories: {github_data['public_repos']}
Followers: {github_data['followers']}
Following: {github_data['following']}
Location: {github_data['location']}

"""

    extra_context = f"""

LinkedIn Profile:
{linkedin}

GitHub Profile:
{github}

Tableau Public:
{tableau}

Power BI:
{powerbi}

"""

    result = analyze_with_gemini(
        resume_text + extra_context
    )

    result["github"] = github_data

    print(result)

    return result