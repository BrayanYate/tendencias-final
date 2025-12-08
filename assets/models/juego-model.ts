export interface Juego {
    appid: number;
    nombre: string;
    metacritic: number;
    price: number;
    generos: string;
    plataformas: string;
    reseñas_positivas: number;
    fecha_salida: string;
}

export interface MetacriticSteamReviews {
    metacritic: number;
    reseñas_positivas: number;

}

export interface JuegoAno {
    genero: string;
    año: string;
    total: string;

}

export interface TopJugados {
    appid: number;
    nombre: string;
    jugadores: string;
}

export interface Genero {
    genero: string;
    total: number;
    porcentaje: number;
}

export interface TopMetacritic {
    appid: number;
    nombre: string;
    metacritic: number;
    generos: string;
}