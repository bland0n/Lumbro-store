import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LibroService } from '../../core/services/libro';
import { Libro } from '../../core/services/models/libro.model';
import { LibroCard } from '../../shared/components/libro-card/libro-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, LibroCard],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  
  private libroService = inject(LibroService);
  
  librosDestacados: Libro[] = [];

  ngOnInit(): void {
    this.librosDestacados = this.libroService.getLibros().filter(Libro => Libro.feature === 'novedad');
  }
}