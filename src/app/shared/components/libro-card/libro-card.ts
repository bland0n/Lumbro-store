import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Libro } from '../../../core/services/models/libro.model';
import { CarritoService } from '../../../core/services/carrito';

@Component({
  imports: [CommonModule],
  standalone: true,
  selector: 'app-libro-card',
  styleUrl: './libro-card.css',
  templateUrl: './libro-card.html',
})
export class LibroCard {
  @Input({required: true}) libro!: Libro;
  private carritoService = inject(CarritoService);

  agregarAlCarrito(): void {
    this.carritoService.agregarLibro(this.libro);
  }
}
