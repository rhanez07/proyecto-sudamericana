import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EquipoList } from '../../components/sudamericana/equipo-list/equipo-list';

@Component({
  selector: 'app-sudamericana',
  standalone: true,
  imports: [EquipoList],
  templateUrl: './sudamericana.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Sudamericana { }