import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { SudamericanaService } from '../../../services/sudamericana.service';

@Component({
  selector: 'app-equipo-create',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './equipo-create.html'
})
export class EquipoCreate {
  private fb = inject(FormBuilder);
  private srv = inject(SudamericanaService);
  private router = inject(Router);

  public equipoForm = this.fb.group({
    nombre: ['', [Validators.required]],
    pais: ['', [Validators.required]],
    titulos: [0]
  });

  onSubmit() {
    if (this.equipoForm.invalid) return;
    this.srv.agregarEquipo(this.equipoForm.value as any).subscribe(() => {
      this.router.navigate(['/sudamericana']);
    });
  }
}