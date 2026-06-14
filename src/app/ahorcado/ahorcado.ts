import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PalabraService } from '../services/palabra';

@Component({
  selector: 'app-ahorcado',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ahorcado.html',
  styleUrls: ['./ahorcado.css']
})
export class AhorcadoComponent implements OnInit {

  palabra: string = '';
  categoria: string = '';
  letrasAdivinadas: string[] = [];
  letrasErradas: string[] = [];
  maxErrores: number = 6;

  abecedario: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  constructor(private palabraService: PalabraService) {}

  ngOnInit(): void {
    this.nuevaPartida();
  }

  nuevaPartida(): void {
    const datos = this.palabraService.obtenerPalabraAleatoria();
    this.palabra = datos.palabra;
    this.categoria = datos.categoria;
    this.letrasAdivinadas = [];
    this.letrasErradas = [];
  }

  intentar(letra: string): void {
    if (this.letraUsada(letra) || this.juegoTerminado()) return;

    if (this.palabra.includes(letra)) {
      this.letrasAdivinadas.push(letra);
    } else {
      this.letrasErradas.push(letra);
    }
  }

  letraUsada(letra: string): boolean {
    return this.letrasAdivinadas.includes(letra) || 
           this.letrasErradas.includes(letra);
  }

  obtenerPalabraOculta(): string[] {
    return this.palabra.split('').map(l => 
      this.letrasAdivinadas.includes(l) ? l : '_'
    );
  }

  gano(): boolean {
    return this.palabra.split('').every(l => 
      this.letrasAdivinadas.includes(l)
    );
  }

  perdio(): boolean {
    return this.letrasErradas.length >= this.maxErrores;
  }

  juegoTerminado(): boolean {
    return this.gano() || this.perdio();
  }
}