import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LibroService } from '../../core/services/libro';
import { Libro } from '../../core/services/models/libro.model';
import { LibroCard } from '../../shared/components/libro-card/libro-card';


@Component({
  imports: [CommonModule, RouterLink, LibroCard],
  selector: 'app-catalog',
  styleUrl: './catalog.css',
  templateUrl: './catalog.html',
})

export class Catalog implements OnInit {
  private LibroService = inject(LibroService);

  Libros: Libro[] = [];
  categoriaseleccionada: string = 'Todas';

  categorias: string[] = ['Todas', 'Narrativa', 'Ciencia Ficción', 'Clásicos', 'Divulgación'];

  ngOnInit(): void {
    this.Libros = this.LibroService.getLibros();
  }

  filtrarPorCategoria(categoria: string): void {
    this.categoriaseleccionada = categoria;
    const todosLosLibros = this.LibroService.getLibros();

    if (categoria === 'Todas') {
      this.Libros = todosLosLibros;
    } else {
      this.Libros = todosLosLibros.filter(libro => libro.categoria === categoria)
    }
  }

}
