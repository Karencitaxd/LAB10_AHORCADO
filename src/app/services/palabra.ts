import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PalabraService {

  private palabras = [
    { palabra: 'ANGULAR', categoria: 'Tecnología' },
    { palabra: 'COMPONENTE', categoria: 'Tecnología' },
    { palabra: 'TYPESCRIPT', categoria: 'Tecnología' },
    { palabra: 'SERVICIO', categoria: 'Tecnología' },
    { palabra: 'DIRECTIVA', categoria: 'Tecnología' },
    { palabra: 'INTERNET', categoria: 'Tecnología' },
    { palabra: 'PROGRAMACION', categoria: 'Tecnología' },
    { palabra: 'JAVASCRIPT', categoria: 'Tecnología' },
  ];

  obtenerPalabraAleatoria() {
    const indice = Math.floor(Math.random() * this.palabras.length);
    return this.palabras[indice];
  }
}