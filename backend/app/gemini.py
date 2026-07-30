import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def analyze_with_gemini(resume_text: str):

    prompt = f"""
You are an Expert ATS Resume Analyzer and Career Coach.

Analyze the following resume carefully.

If LinkedIn, GitHub, Tableau Public or Power BI information is available,
consider it while evaluating the candidate.

Return ONLY valid JSON.

Rules:

1. Resume score should be between 0 and 100.

2. Return a score_breakdown using:
- skills_match (out of 35)
- ats_compatibility (out of 25)
- projects (out of 20)
- resume_quality (out of 20)

3. The total of all four values MUST equal the final score.

4. Write a professional summary in maximum 3 lines.

5. Return ONLY the TOP 10 technical skills.

6. Return ONLY the TOP 5 missing skills.

7. Return EXACTLY 3 strengths.

8. Return EXACTLY 3 weaknesses.

9. Return EXACTLY 5 ATS improvement suggestions.

10. Return EXACTLY 5 career recommendations.

11. Suggestions should be practical and actionable.

12. If GitHub profile information is provided,
use it while evaluating projects and recommendations.

13. Do NOT include markdown.

14. Return ONLY JSON.

JSON Format:

{{
    "score": 0,

    "score_breakdown": {{
        "skills_match": 0,
        "ats_compatibility": 0,
        "projects": 0,
        "resume_quality": 0
    }},

    "summary": "",

    "skills": [],

    "missing_skills": [],

    "strengths": [],

    "weaknesses": [],

    "suggestions": [],

    "recommendations": []
}}

Resume:

{resume_text}

"""

    response = client.models.generate_content(
        model="models/gemini-flash-latest",
        contents=prompt
    )

    text = response.text.strip()

    if text.startswith("```json"):
        text = text.replace("```json", "").replace("```", "").strip()

    try:
        return json.loads(text)

    except json.JSONDecodeError:

        return {

            "score": 0,

            "score_breakdown": {

                "skills_match": 0,
                "ats_compatibility": 0,
                "projects": 0,
                "resume_quality": 0

            },

            "summary": "Unable to analyze the resume.",

            "skills": [],

            "missing_skills": [],

            "strengths": [],

            "weaknesses": [],

            "suggestions": [

                "Upload a clearer resume.",
                "Use an ATS-friendly resume format.",
                "Add relevant technical skills.",
                "Include measurable project achievements.",
                "Keep formatting simple and professional."

            ],

            "recommendations": [

                "Improve your GitHub profile.",
                "Optimize your LinkedIn profile.",
                "Build more real-world projects.",
                "Learn role-specific technologies.",
                "Earn relevant certifications."

            ]

        }