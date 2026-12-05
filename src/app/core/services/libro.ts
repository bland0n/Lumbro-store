import { Injectable } from '@angular/core';
import { Libro } from '../services/models/libro.model';

@Injectable({
  providedIn: 'root'
})

export class LibroService {
  private libros: Libro[] = [
    {
      id: 1,
      titulo: 'El Aleph',
      autor: 'Jorge Luis Borges',
      precio: 25,
      imagen: 'https://static.cegal.es/imagenes/marcadas/9788420/978842063311.gif',
      categoria: 'Narrativa',
      sinopsis: 'Una de las obras fundamentales de Borges, donde la realidad y el infinito se entrelazan de forma magistral.',
      feature: 'novedad',
      estado: 'en stock'
    },
    {
      id: 2,
      titulo: 'Fahrenheit 451',
      autor: 'Ray Bradbury',
      precio: 30,
      imagen: 'https://upload.wikimedia.org/wikipedia/en/d/db/Fahrenheit_451_1st_ed_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
      categoria: 'Ciencia Ficción',
      sinopsis: 'Una historia distópica sobre un futuro donde los libros están prohibidos y los bomberos se encargan de quemarlos.',
      feature: 'novedad',
      estado: 'en stock'
    },
    {
      id: 3,
      titulo: 'La Metamorfosis',
      autor: 'Franz Kafka',
      precio: 20,
      imagen: 'https://preview.redd.it/which-version-of-the-metamorphosis-should-i-read-v0-3m9p6rtoko2h1.jpg?width=640&crop=smart&auto=webp&s=5698bbd140c8082da697901f4e9a5918b43ecdeb',
      categoria: 'Clásicos',
      sinopsis: 'Gregor Samsa amanece una mañana convertido en un insecto monstruoso, dando inicio a una de las grandes parábolas del siglo XX.',
      feature: 'novedad',
      estado: 'en stock'
    },
    {
      id: 4,
      titulo: 'Veinte Mil Leguas de Viaje Submarino',
      autor: 'Julio Verne',
      precio: 20,
      imagen: 'https://images.uncyclomedia.co/inciclopedia/es/1/1f/Veinte-mil-leguas-de-viaje-submarino.jpg',
      categoria: 'Ciencia Ficción',
      sinopsis: 'Embárcate en una increíble aventura submarina con Veinte Mil Leguas de Viaje Submarino de Jules Verne. Cuando aparece el misterioso Nautilus, el revolucionario submarino del Capitán Nemo lleva al profesor Aronnax y sus compañeros en un audaz viaje bajo la superficie del océano.',
      feature: 'novedad',
      estado: 'en stock'
    },
    {
      id: 5,
      titulo: 'En un metro de bosque',
      autor: ' David G. Haskell',
      precio: 20,
      imagen: 'https://m.media-amazon.com/images/I/81m3wlrGeZL._UF1000,1000_QL80_.jpg',
      categoria: 'Divulgación',
      sinopsis: 'Un hombre se sienta cada día durante un año en la misma piedra del mismo bosque, a veces bien abrigado contra el frío y la lluvia, otras a pleno sol, a veces sin que pase nada, otras asistiendo a acontecimientos increíbles, y lo narra en un libro.',
      feature: 'novedad',
      estado: 'en stock'
    },
    {
      id: 6,
      titulo: 'Dune',
      autor: ' Frank Herbert',
      precio: 20,
      imagen: 'https://www.hachette.co.uk/wp-content/uploads/2023/04/hbg-title-dune-506.jpg?w=437',
      categoria: 'Ciencia Ficción',
      sinopsis: 'Dune es una épica historia de ciencia ficción ambientada en un futuro lejano (unos 10,000 años adelante) dentro de un imperio galáctico de carácter feudal.',
      feature: '',
      estado: 'ultimos'
    },
    {
      id: 7,
      titulo: 'Solaris',
      autor: 'STANISLAW LEM ',
      precio: 20,
      imagen: 'https://www.internacionallibrosyregalos.com/media/catalog/product/9/7/9788415130093_1.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=&width=&canvas=:',
      categoria: 'Ciencia Ficción',
      sinopsis: 'Kris Kelvin acaba de llegar a Solaris. Su misión es esclarecer los problemas de conducta de los tres tripulantes de la única estación de observación situada en el planeta. Solaris es un lugar peculiar: no existe la tierra firme, únicamente un extenso océano dotado de vida y presumiblemente, de inteligencia.',
      feature: '',
      estado: 'ultimos'
    },

        {
      id: 7,
      titulo: 'El mesías de Dune (Dune Messiah)',
      autor: 'STANISLAW LEM ',
      precio: 20,
      imagen: 'https://www.internacionallibrosyregalos.com/media/catalog/product/9/7/9788415130093_1.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=&width=&canvas=:',
      categoria: 'Ciencia Ficción',
      sinopsis: 'El mesías de Dune (Dune Messiah, 1969) es la segunda novela de ciencia ficción de la saga Dune escrita por Frank Herbert, situada doce años después de los eventos de Dune. En ella, Paul Atreides Muad Dib gobierna como emperador y figura religiosa mientras enfrenta las consecuencias de su victoria y una conspiración de las grandes facciones del imperio',
      feature: '',
      estado: 'ultimos'
    },

  ];

  getLibros(): Libro[] {
    return this.libros;
  }

  getLibroById(id: number): Libro | undefined {
    return this.libros.find(l => l.id === id);
  }
}