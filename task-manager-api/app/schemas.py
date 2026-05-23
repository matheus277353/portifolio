from pydantic import BaseModel, EmailStr
from typing import Optional, List
import datetime

# --------------------------------------------------------------------------
# USER SCHEMAS
# --------------------------------------------------------------------------
class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    created_at: datetime.datetime
    is_active: bool

    class Config:
        from_attributes = True

# --------------------------------------------------------------------------
# TASK SCHEMAS
# --------------------------------------------------------------------------
class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    completed: Optional[bool] = False
    priority: Optional[str] = "medium"  # "low", "medium", "high"
    due_date: Optional[datetime.datetime] = None

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None
    priority: Optional[str] = None
    due_date: Optional[datetime.datetime] = None

class TaskResponse(TaskBase):
    id: int
    created_at: datetime.datetime
    updated_at: datetime.datetime
    owner_id: int

    class Config:
        from_attributes = True

# --------------------------------------------------------------------------
# AUTH TOKEN SCHEMAS
# --------------------------------------------------------------------------
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None
