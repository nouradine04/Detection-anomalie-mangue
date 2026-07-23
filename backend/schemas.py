from pydantic import BaseModel
from typing import List, Optional
import datetime

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str

class UserLogin(UserBase):
    password: str

class UserResponse(UserBase):
    id: int

    class Config:
        from_attributes = True

class CommentBase(BaseModel):
    content: str
    author: str

class CommentCreate(CommentBase):
    pass

class CommentResponse(CommentBase):
    id: int
    post_id: int
    created_at: datetime.datetime

    class Config:
        from_attributes = True

class PostBase(BaseModel):
    title: str
    content: str
    author: str
    category: str
    audio: Optional[str] = None # Optional Base64 audio recording

class PostCreate(PostBase):
    pass

class PostResponse(PostBase):
    id: int
    created_at: datetime.datetime
    comments: List[CommentResponse] = []

    class Config:
        from_attributes = True
