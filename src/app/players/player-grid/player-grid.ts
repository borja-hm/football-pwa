import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

import { MatTableModule } from '@angular/material/table';

import { Player } from '../../models/player.interface';

@Component({
  selector: 'app-player-grid',
  standalone: true,

  imports: [CommonModule, MatTableModule],

  templateUrl: './player-grid.html',
  styleUrls: ['./player-grid.scss'],
})
export class PlayerGrid {
  @Input({ required: true })
  players: Player[] = [];

  displayedColumns: string[] = ['image', 'name', 'team', 'position', 'nationality'];

  constructor(private router: Router) {}

  goToDetail(player: Player): void {
    this.router.navigate(['/player', player.idPlayer]);
  }
}
