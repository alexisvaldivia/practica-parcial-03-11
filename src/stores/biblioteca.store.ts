import { defineStore } from 'pinia';
import type { Libro } from '../models/modelos.ts';

interface BibliotecaState {
	loading: boolean;
	data: Libro[];
	error: string | null;
}

export const useBibliotecaStore = defineStore('biblioteca', {
	state: (): BibliotecaState => ({ loading: true, data: [
	{
		id: 1,
		titulo: "El Hobbit",
		autor: "J. R. R. Tolkien",
		paginas: 310,
		disponible: true,
		categoriaId: 1,
		fechaRegistro: "2024-01-15",
	},
	{
		id: 2,
		titulo: "Cien años de soledad",
		autor: "Gabriel García Márquez",
		paginas: 417,
		disponible: false,
		categoriaId: 2,
		fechaRegistro: "2024-02-10",
	},
	{
		id: 3,
		titulo: "1984",
		autor: "George Orwell",
		paginas: 328,
		disponible: true,
		categoriaId: 3,
		fechaRegistro: "2024-03-01",
	},
	{
		id: 4,
		titulo: "Fahrenheit 451",
		autor: "Ray Bradbury",
		paginas: 256,
		disponible: false,
		categoriaId: 3,
		fechaRegistro: "2024-03-05",
	},
	{
		id: 5,
		titulo: "Don Quijote de la Mancha",
		autor: "Miguel de Cervantes",
		paginas: 863,
		disponible: true,
		categoriaId: 2,
		fechaRegistro: "2024-04-01",
	},
	{
		id: 6,
		titulo: "El Principito",
		autor: "Antoine de Saint-Exupéry",
		paginas: 96,
		disponible: true,
		categoriaId: 4,
		fechaRegistro: "2024-04-12",
	},
	{
		id: 7,
		titulo: "Ready Player One",
		autor: "Ernest Cline",
		paginas: 374,
		disponible: false,
		categoriaId: 5,
		fechaRegistro: "2024-05-20",
	},
	{
		id: 8,
		titulo: "La Sombra del Viento",
		autor: "Carlos Ruiz Zafón",
		paginas: 568,
		disponible: true,
		categoriaId: 2,
		fechaRegistro: "2024-05-25",
	},
	{
		id: 9,
		titulo: "El Nombre del Viento",
		autor: "Patrick Rothfuss",
		paginas: 662,
		disponible: false,
		categoriaId: 1,
		fechaRegistro: "2024-06-03",
	},
	{
		id: 10,
		titulo: "Sapiens",
		autor: "Yuval Noah Harari",
		paginas: 498,
		disponible: true,
		categoriaId: 6,
		fechaRegistro: "2024-06-10",
	}
], error: null }),

	actions: {
		addLibro(libro: Libro) {
			const libroExistente = this.data.some(
				(element: Libro) => element.id === libro.id
			);

			if (libroExistente) {
				this.error = 'Este libro ya se encuentra, no se puede agregar.';
				return;
			}

			this.data.push(libro);
		},
		asignarCategoria(libro: Libro, categoria: number) {
			const libroToAsignar = this.data.find((e: Libro) => e.id === libro.id);
			if (!libroToAsignar) {
				console.log('No se encontro libro');
			}

			if (libroToAsignar) libroToAsignar.categoriaId = categoria;
		},
		cambiarDisponibilidad(idLibro: number) {
			const libroToUpdate = this.data.find((e) => e.id === idLibro);

			if (libroToUpdate) {
				libroToUpdate.disponible = !libroToUpdate;
				console.log(
					`El libro ${libroToUpdate.titulo} cambio su disponibilidad a ${libroToUpdate.disponible}`
				);
			}
		},
	},

	getters: {
		getByTitulo: (state: BibliotecaState): Libro[] => {
			return [...state.data].sort((a, b) => a.titulo.localeCompare(b.titulo));
		},
		getByPaginas: (state: BibliotecaState): Libro[] => {
			return [...state.data].sort((a, b) => a.paginas - b.paginas);
		},

		filterByCategory: (state: BibliotecaState) => {
			return (categoria: number) =>
				[...state.data].filter((el) => el.categoriaId === categoria);
		},
	},
});
