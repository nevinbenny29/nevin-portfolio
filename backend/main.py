from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Nevin Portfolio Backend is running!"
    }


@app.get("/api/projects")
def get_projects():
    return [
        {
            "id": 1,
            "name": "AI Chatbot",
            "description": "An AI chatbot project.",
            "technology": ["Python", "AI"]
        },
        {
            "id": 2,
            "name": "Portfolio Website",
            "description": "My personal portfolio website.",
            "technology": ["HTML", "CSS", "JavaScript"],
            "github": "https://github.com/nevinbenny29/nevin-portfolio",
            "demo": "https://nevin-portfolio-orcin.vercel.app"
        }
    ]