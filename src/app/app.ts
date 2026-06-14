import { Component } from '@angular/core';
import { AhorcadoComponent } from './ahorcado/ahorcado';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AhorcadoComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'ahorcado';
}