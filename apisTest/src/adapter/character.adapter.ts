
import type { Character } from "../models/character.model"

export const transformCharacter = (char:Character) => {
    return {
        id:char.id,
        name:char.name,
        image:char.image,
        status: char.status,
        species:char.species,
        origin:char.origin.name
    }
}