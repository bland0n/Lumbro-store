import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink} from '@angular/router';
import { LibroService } from '../../core/services/libro';
import { CarritoService } from '../../core/services/carrito';
import { Libro } from '../../core/services/models/libro.model';

@Component({
  selector: 'app-libro-detalle',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './libro-detalle.html',
  styleUrls: ['./libro-detalle.css']
})
export class LibroDetalleComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private libroService = inject(LibroService);
  private carritoService = inject(CarritoService);

  libro?: Libro;

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);

    if (id) {
      this.libro = this.libroService.getLibroById(id);
    }
  }

  agregarAlCarrito(): void {
    if (this.libro) {
      this.carritoService.agregarLibro(this.libro);
    }
  }
}