import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Catalog } from './features/catalog/catalog';
import { Component } from '@angular/core';

export const routes: Routes = [

    {path: '', component: Home},
    {path: 'catalogo', component: Catalog},
    {path: '**', redirectTo: ''}
    
];
