from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(
    title="Nevin Portfolio API",
    version="1.0.0"
)


# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://nevin-portfolio-orcin.vercel.app"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# HOME
# =========================

@app.get("/")
def home():
    return {
        "message": "Nevin Portfolio Backend is running!"
    }


# =========================
# PROJECTS
# =========================

@app.get("/api/projects")
def get_projects():

    return [

        {
            "id": 1,
            "name": "AI Chatbot",
            "description": "An AI chatbot project.",
            "technology": [
                "Python",
                "AI"
            ],
            "github": "",
            "demo": ""
        },

        {
            "id": 2,
            "name": "Portfolio Website",
            "description": "My personal portfolio website.",
            "technology": [
                "HTML",
                "CSS",
                "JavaScript"
            ],
            "github": "https://github.com/nevinbenny29/nevin-portfolio",
            "demo": "https://nevin-portfolio-orcin.vercel.app"
        }

    ]