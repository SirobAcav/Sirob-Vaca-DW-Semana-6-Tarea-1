import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  usuario = '';

  constructor(private router: Router) {

    this.usuario = localStorage.getItem('usuario') || '';

    if (!this.usuario) {
      this.router.navigate(['']);
    }
  }

  cerrarSesion() {

    localStorage.removeItem('usuario');

    this.router.navigate(['']);
  }
}