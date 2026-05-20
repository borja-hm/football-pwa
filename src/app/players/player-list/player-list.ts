import { Component, inject, OnInit } from '@angular/core';

import { animate, style, transition, trigger } from '@angular/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Player } from '../../models/player.interface';
import { FootballApiService } from '../../services/players';
import { PlayerCard } from '../player-card/player-card';
import { PlayerGrid } from '../player-grid/player-grid';

@Component({
  selector: 'app-player-list',
  standalone: true,
  imports: [MatProgressSpinnerModule, MatButtonModule, PlayerCard, PlayerGrid],
  templateUrl: './player-list.html',
  styleUrls: ['./player-list.scss'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({
          opacity: 0,
          transform: 'translateY(20px)',
        }),

        animate(
          '500ms ease-out',

          style({
            opacity: 1,
            transform: 'translateY(0)',
          }),
        ),
      ]),
    ]),
  ],
})
export class PlayerList implements OnInit {
  private apiService = inject(FootballApiService);

  players: Player[] = [];

  loading = true;

  viewMode: 'cards' | 'table' = 'cards';

  ngOnInit(): void {
    this.apiService.getPlayers().subscribe({
      next: (data) => {
        this.players = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }
}
