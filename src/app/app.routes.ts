import { Routes } from '@angular/router';

import { PlayerDetail } from './players/player-detail/player-detail';
import { PlayerList } from './players/player-list/player-list';

export const routes: Routes = [
  {
    path: '',
    component: PlayerList,
  },
  {
    path: 'player/:id',
    component: PlayerDetail,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
