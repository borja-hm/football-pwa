import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { PlayerDetailResponse, PlayersResponse } from '../models/api-response.interface';
import { Player } from '../models/player.interface';

@Injectable({
  providedIn: 'root',
})
export class FootballApiService {
  private http = inject(HttpClient);

  private apiUrl = 'https://www.thesportsdb.com/api/v1/json/3';

  /**
   * Obtener jugadores del FC Barcelona
   */
  getPlayers(): Observable<Player[]> {
    return this.http
      .get<PlayersResponse>(`${this.apiUrl}/lookup_all_players.php?id=133604`)
      .pipe(map((response) => response.player || []));
  }

  /**
   * Obtener detalle jugador por ID
   */
  getPlayerById(id: string): Observable<Player> {
    return this.http
      .get<PlayerDetailResponse>(`${this.apiUrl}/lookupplayer.php?id=${id}`)
      .pipe(map((response) => response.players[0]));
  }
}
