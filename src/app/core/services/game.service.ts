import { lastValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import {
  GameSearchParams,
  GamesResponse,
  GetFiltersResponse,
  SearchGameResponse,
} from '../../shared/models/game';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  constructor(private _http: HttpClient) {}

  private apiUrl = 'http://localhost:1337/api';

  getGameData(gameId: string): Promise<any> {
    return this._http.get(`${this.apiUrl}/games/${gameId}`).toPromise();
  }

  async getGames(params: GameSearchParams): Promise<SearchGameResponse> {
    return await lastValueFrom(
      this._http.get<SearchGameResponse>(`${this.apiUrl}/games`, {
        withCredentials: true,
        params: { ...params },
      })
    );
  }

  async getFilters(): Promise<GetFiltersResponse> {
    return await lastValueFrom(
      this._http.get<GetFiltersResponse>(`${this.apiUrl}/games/filters`, {
        withCredentials: true,
      })
    );
  }
}
