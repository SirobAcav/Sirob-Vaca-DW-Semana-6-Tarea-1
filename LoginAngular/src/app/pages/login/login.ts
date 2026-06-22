import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  usuario = '';
  password = '';
  mensaje = '';

  private authService = inject(AuthService);
  private router = inject(Router);

  ingresar() {
    this.authService.login(this.usuario, this.password).subscribe({
      next: (resp: any) => {
        localStorage.setItem('usuario', resp.nombreUsuario);
        this.router.navigate(['/home']);
      },
      error: () => {
        this.mensaje = 'Usuario o contraseña incorrectos';
      }
    });
  }
}