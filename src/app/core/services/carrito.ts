import { Injectable, signal } from '@angular/core';
import { Libro } from './models/libro.model';

@Injectable({
    providedIn: 'root'
})

export class CarritoService {

    totalItems = signal<number>(0);
    
    items: Libro[] = [];

    agregarLibro (libro: Libro): void {
        this.items.push(libro);
        this.totalItems.update(cantidad => cantidad + 1);
    }
}
