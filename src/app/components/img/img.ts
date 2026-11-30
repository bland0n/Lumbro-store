import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CarritoService } from '../../core/services/carrito';

@Component({
  standalone: true, 
   imports: [RouterLink],
  selector: 'app-Nav',
  styleUrl: './img.css',
  templateUrl: './img.html',
})
export class Nav {

  carritoService = inject(CarritoService);
  
}
