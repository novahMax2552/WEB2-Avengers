from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import json

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load characters from JSON
with open("characters.json") as f:
    data = json.load(f)
    characters = data["characters"]

class Character(BaseModel):
    id: int
    name: str
    realName: str
    universe: str

@app.get("/characters", response_model=List[Character])
def get_characters():
    return characters

@app.get("/characters/{char_id}", response_model=Character)
def get_character(char_id: int):
    for char in characters:
        if char["id"] == char_id:
            return char
    raise HTTPException(status_code=404, detail="Character not found")

@app.post("/characters", response_model=Character)
def create_character(character: Character):
    for c in characters:
        if c.name.lower() == character.name.lower() or c.realName.lower() == character.realName.lower():
            raise HTTPException(status_code=400, detail="Hero already exists with same name or real name")
    characters.append(character)
    if any(c["id"] == character.id for c in characters):
        raise HTTPException(status_code=400, detail="ID already exists")
    characters.append(character.dict())
    return character

@app.put("/characters/{char_id}", response_model=Character)
def update_character(char_id: int, updated: Character):
    for i, char in enumerate(characters):
        if char["id"] == char_id:
            characters[i] = updated.dict()
            return updated
    raise HTTPException(status_code=404, detail="Character not found")

@app.delete("/characters/{char_id}")
def delete_character(char_id: int):
    for i, char in enumerate(characters):
        if char["id"] == char_id:
            del characters[i]
            return {"message": "Character deleted"}
    raise HTTPException(status_code=404, detail="Character not found")