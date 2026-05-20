import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { Player } from '../../models/player.interface';

@Component({
  selector: 'app-player-card',
  standalone: true,

  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule],

  templateUrl: './player-card.html',
  styleUrls: ['./player-card.scss'],
})
export class PlayerCard {
  @Input({ required: true })
  player!: Player;
}
