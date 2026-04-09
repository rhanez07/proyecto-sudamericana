import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SudamericanaService } from '../../../services/sudamericana.service';

@Component({
  selector: 'app-equipo-by-id',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './equipo-by-id.html'
})
export class EquipoById implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private srv = inject(SudamericanaService);
  private router = inject(Router);
  public id: string = '';
  public equipoForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    pais: ['', Validators.required],
    titulos: [0]
  });

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.srv.obtenerEquipoPorId(this.id).subscribe(res => this.equipoForm.patchValue(res));
  }

  onSubmit() {
    this.srv.actualizarEquipo(this.id, this.equipoForm.value as any).subscribe(() => {
      this.router.navigate(['/sudamericana']);
    });
  }
}