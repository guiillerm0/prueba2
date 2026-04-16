

export interface Character {
    id: number;
    name:string;
    image:string;
    status: 'Alive' | 'Dead' | 'unknown';
    species:string;
    origin:{name:string}
}