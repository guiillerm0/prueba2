import {fetchCharacters} from "../hooks/useCharacters"
import { CharacterCard } from "./CharacterCard";
import { useState } from "react";

export function CharactersGrid (){

    const {characters, isLoading, error} = fetchCharacters();
    const [searchTerm, setSearchTerm] = useState<string>('')

    if (isLoading) return <div>No se pudieron cargar los personajes</div>
    if (error) return <div>Hubo un error {error}</div>

    const filteredCharacters = characters?.filter((char)=> char.name.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()))

    return (
        <section>
            <input
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            >
            </input>
            {filteredCharacters?.length === 0 ? (
                <p>No se encontraron personajes con ese nombre.</p>
            ) : (
                <div style={{
                    display:'flex',
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between'
                }}>
                    {filteredCharacters?.map((char) => (
                        <CharacterCard key={char.id} character={char}/>
                    ))}
                </div>
            )}
        </section>
    )

}