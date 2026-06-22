import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5074/api/Auth';

  login(usuario: string, password: string) {

    return this.http.post(
      `${this.apiUrl}/login`,
      {
        usuario,
        password
      }
    );
  }

  validarSesion(usuario: string) {

    return this.http.get(
      `${this.apiUrl}/validar-sesion?usuario=${usuario}`
    );
  }
}