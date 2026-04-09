import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SudamericanaService } from '../../../services/sudamericana.service';

@Component({
  selector: 'app-equipo-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './equipo-list.html'
})
export class EquipoList implements OnInit {
  
  
  public srv = inject(SudamericanaService);

  ngOnInit() {
    
    this.srv.obtenerEquipos();
  }

  onDelete(id: string) {
    if (confirm('¿Eliminar equipo del torneo?')) {
      
      this.srv.eliminarEquipo(id).subscribe(() => {
        this.srv.obtenerEquipos();
      });
    }
  }
}