import { transformCharacter } from "../adapter/character.adapter"

const API = "https://rickandmortyapi.com/api/character"

export const getCharacters = async () => {

    try{
        const response = await fetch(API)
        if(!response.ok){
            throw new Error(`Hubo un error: ${response.status} ${response.statusText}`)
        }
        const data = await response.json()
        return data.results.map((char:any) => transformCharacter(char))
    }
    catch(error){
        console.error(error)
        throw error;
    }

}