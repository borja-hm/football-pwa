import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';

import { ActivatedRoute, RouterModule } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';

import { Player } from '../../models/player.interface';
import { FootballApiService } from '../../services/players';

@Component({
  selector: 'app-player-detail',
  standalone: true,

  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatCardModule,
    MatTabsModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],

  templateUrl: './player-detail.html',
  styleUrls: ['./player-detail.scss'],
})
export class PlayerDetail implements OnInit {
  private route = inject(ActivatedRoute);

  private apiService = inject(FootballApiService);

  player?: Player;

  loading = true;

  showDetails = false;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.apiService.getPlayerById(id).subscribe({
        next: (data) => {
          this.player = data;
          this.loading = false;
        },

        error: (err) => {
          console.error(err);
          this.loading = false;
        },
      });
    }
  }

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }
}
