
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String, DateTime, func

from database import Base, engine, SessionLocal


# =====================================
# DATABASE MODEL
# =====================================

class Subscriber(Base):
    __tablename__ = "subscribers"

    id = Column(Integer, primary_key=True, index=True)

    email = Column(
        String(255),
        unique=True,
        index=True,
        nullable=False
    )

    created_at = Column(
        DateTime,
        server_default=func.now()
    )


# Create database tables automatically
Base.metadata.create_all(bind=engine)


# =====================================
# FASTAPI APPLICATION
# =====================================

app = FastAPI(
    title="PTO Blog API",
    description="Pharma Trade Promotion Organization Backend",
    version="1.0.0"
)


# Allow React frontend to communicate
app.add_middleware(
    CORSMiddleware,
   allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://pto-blog-site.vercel.app" 
],

    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# =====================================
# REQUEST MODEL
# =====================================

class SubscribeRequest(BaseModel):
    email: EmailStr


# =====================================
# DATABASE CONNECTION
# =====================================

def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


# =====================================
# HOME API
# =====================================

@app.get("/")
def home():
    return {
        "success": True,
        "message": "PTO Backend is running!"
    }


# =====================================
# NEWSLETTER SUBSCRIPTION API
# =====================================

@app.post("/api/subscribe")
def subscribe(
    request: SubscribeRequest,
    db: Session = Depends(get_db)
):

    email = str(request.email).lower().strip()

    # Check existing subscriber
    existing = db.query(Subscriber).filter(
        Subscriber.email == email
    ).first()

    if existing:
        raise HTTPException(
            status_code=409,
            detail="Email already subscribed!"
        )

    # Save subscriber
    new_subscriber = Subscriber(email=email)

    db.add(new_subscriber)
    db.commit()
    db.refresh(new_subscriber)

    return {
        "success": True,
        "message": "Successfully subscribed!",
        "email": new_subscriber.email
    }


# =====================================
# GET SUBSCRIBERS API
# =====================================

@app.get("/api/subscribers")
def get_subscribers(db: Session = Depends(get_db)):

    subscribers = db.query(Subscriber).all()

    return {
        "success": True,
        "total": len(subscribers),
        "subscribers": [
            {
                "id": subscriber.id,
                "email": subscriber.email,
                "created_at": subscriber.created_at
            }
            for subscriber in subscribers
        ]
    }


# =====================================
# BLOG POSTS API
# =====================================

BLOG_POSTS = [
    {
        "id": 1,
        "title": "The Future of Pharmaceutical Research",
        "category": "Research",
        "excerpt": "Explore new developments in pharmaceutical research.",
        "date": "2026-12-01"
    },
    {
        "id": 2,
        "title": "Technology Transforming Healthcare",
        "category": "Technology",
        "excerpt": "Discover how technology is changing healthcare.",
        "date": "2026-12-02"
    },
    {
        "id": 3,
        "title": "Medical Innovation and Development",
        "category": "Innovation",
        "excerpt": "Learn about emerging medical innovations.",
        "date": "2026-12-03"
    },
    {
        "id": 4,
        "title": "The Pharmaceutical Industry Today",
        "category": "Industry",
        "excerpt": "Understand the changing pharmaceutical industry.",
        "date": "2026-12-04"
    },
    {
        "id": 5,
        "title": "Healthcare Business Opportunities",
        "category": "Trade",
        "excerpt": "Explore healthcare business opportunities.",
        "date": "2026-12-05"
    }
]


@app.get("/api/posts")
def get_posts():
    return {
        "success": True,
        "total": len(BLOG_POSTS),
        "posts": BLOG_POSTS
    }
