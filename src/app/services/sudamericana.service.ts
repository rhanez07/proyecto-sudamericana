import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Equipo } from '../interfaces/equipo.interface';

@Injectable({ providedIn: 'root' })
export class SudamericanaService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/equipos';
  public equipos = signal<Equipo[]>([]);

  obtenerEquipos() {
    this.http.get<Equipo[]>(this.url).subscribe(res => this.equipos.set(res));
  }

  obtenerEquipoPorId(id: string) {
    return this.http.get<Equipo>(`${this.url}/${id}`);
  }

  agregarEquipo(equipo: Equipo) {
    return this.http.post<Equipo>(this.url, equipo);
  }

  actualizarEquipo(id: string, equipo: Equipo) {
    return this.http.put<Equipo>(`${this.url}/${id}`, equipo);
  }

  eliminarEquipo(id: string) {
    return this.http.delete(`${this.url}/${id}`);
  }
}