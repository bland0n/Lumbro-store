import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Catalog } from './features/catalog/catalog';
import { LibroDetalleComponent } from './features/libro-detalle/libro-detalle';
import { Component } from '@angular/core';

export const routes: Routes = [

    {path: '', component: Home},
    {path: 'catalogo', component: Catalog},
    { path: 'libro/:id', component: LibroDetalleComponent},
    {path: '**', redirectTo: ''}
    
];
