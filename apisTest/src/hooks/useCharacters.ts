import type {Character} from "../models/character.model";
import { getCharacters } from "../services/character.service";
import { useEffect, useState } from "react";

export const fetchCharacters = () => {

    const [characters, setCharacters] = useState<Character[]>()
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() =>{

        const loadCharacters = async () => {
            try{
                const response = await getCharacters();
                setCharacters(response);
                setError(null)
            }catch(error){
                setError('Error al conectar la API');
            }finally{
                setIsLoading(false)
            }
            

        };
        loadCharacters()

    },[])

    return {
        characters,
        isLoading,
        error
    }

}
