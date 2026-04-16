import type { Character } from "../models/character.model"

interface Props {
    character:Character
}


export function CharacterCard ({character}:Props) {

    const statusChar = {
        'Alive': '#053207',
        'Dead': '#680909',
        'unknown': '#403f3f'
    }

    return(
        <div style={{
            border: '2px solid white',
            display: 'flex',
            flexDirection: 'column',
            width: '200px',
            justifyContent: 'center',
            alignItems:'center'
        }}>
            <h3>{character.name}</h3>
            <img src={character.image} style={{width:'100px'}}/>
            <p style={{backgroundColor:statusChar[character.status]}}>{character.status}</p>
        </div>
    )
}