import { HttpClient, HttpHeaders} from '@angular/common/http';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'   // <-- Así queda disponible globalmente sin necesidad de agregarlo en providers
})
export class HttpgeneralService {

  constructor(public http: HttpClient) {}

  public doPost(endpoint: string, body: any,  options?: any){
    return this.http.post<any>(endpoint, body, options);
  }

  public doGet<T>(url: string){
    return this.http.get<T>(url)
  }

  getHttpHeaders(): HttpHeaders {
    return new HttpHeaders().set('xhr-name', 'consultar registros');
  }
}