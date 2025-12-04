import { HttpClient, HttpHeaders} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HttpgeneralService } from './http-general.service';
import { Genero, JuegoAno, MetacriticSteamReviews, TopJugados, TopMetacritic } from '../../assets/models/juego-model';
import { Observable } from 'rxjs';
import { environment } from '../../assets/environment/environment';


@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor(public http: HttpgeneralService) {}

    getCorrelacionMetacriticReviews(): Observable<MetacriticSteamReviews[]> {
        return this.http.doGet<MetacriticSteamReviews[]>('/api/stats/correlacion-metacritic-reviews');
    }


    getJuegosPorAno(): Observable<JuegoAno[]> {
        return this.http.doGet<JuegoAno[]>('/api/stats/juegos-por-ano');
    }

    getTopJugados(): Observable<TopJugados[]> {
        return this.http.doGet<TopJugados[]>('/api/stats/top-jugados');
    }

    getTopGeneros(): Observable<Genero[]> {
        return this.http.doGet<Genero[]>('/api/stats/generos');
    }

    getTopMetacritic(): Observable<TopMetacritic[]> {
        return this.http.doGet<TopMetacritic[]>('/api/stats/top-metacritics');
    }
}