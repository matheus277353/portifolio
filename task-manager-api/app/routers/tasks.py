from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from ..database import get_db
from .. import crud, schemas, auth, models

router = APIRouter(prefix="/api/tasks", tags=["Tasks"])

@router.get("", response_model=List[schemas.TaskResponse])
def get_user_tasks(
    completed: Optional[bool] = None,
    priority: Optional[str] = None,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(get_db)
):
    return crud.get_tasks_for_user(db, current_user.id, completed, priority)

@router.post("", response_model=schemas.TaskResponse, status_code=status.HTTP_201_CREATED)
def create_user_task(
    task: schemas.TaskCreate,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(get_db)
):
    return crud.create_task(db, task, current_user.id)

@router.get("/{task_id}", response_model=schemas.TaskResponse)
def get_single_task(
    task_id: int,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(get_db)
):
    db_task = crud.get_task_by_id(db, task_id, current_user.id)
    if not db_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Tarefa não encontrada ou não pertence a este usuário"
        )
    return db_task

@router.put("/{task_id}", response_model=schemas.TaskResponse)
def update_user_task(
    task_id: int,
    task_update: schemas.TaskUpdate,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(get_db)
):
    db_task = crud.update_task(db, task_id, task_update, current_user.id)
    if not db_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Tarefa não encontrada ou não pertence a este usuário"
        )
    return db_task

@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user_task(
    task_id: int,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(get_db)
):
    success = crud.delete_task(db, task_id, current_user.id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Tarefa não encontrada ou não pertence a este usuário"
        )
    return
