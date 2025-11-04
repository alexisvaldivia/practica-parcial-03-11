import { defineStore } from 'pinia';
import type { Prestamo } from '../models/modelos';

import { useBibliotecaStore } from './biblioteca.store';

const bibliotecaStore = useBibliotecaStore();

interface PrestamoState {
	loading: boolean;
	data: Prestamo[];
	error: string | null;
}

export const usePrestamoStore = defineStore('prestamo', {
	state: (): PrestamoState => ({
		loading: true,
		data: [],
		error: null,
	}),

	actions: {
		registrarPrestamo(prestamo: Prestamo) {
			const prestamoExistente = this.data.some((e) => e.id === prestamo.id);

			if (prestamoExistente) {
				console.error('Ya existe un prestamo con ese id.');
				this.error = 'Ya existe un prestamo con ese id.';
				return;
			}
            bibliotecaStore.cambiarDisponibilidad(prestamo.idLibro)
			this.data.push(prestamo);
		},
		marcarDevolucion(idPrestamo: number, fechaDevolucion: string) {
			const prestamoToUpdate = this.data.find((e) => e.id === idPrestamo);
			if (prestamoToUpdate) prestamoToUpdate.fechaDevolucion = fechaDevolucion;
		},
		getters: {
			prestamosActivos: (state: PrestamoState) => {
				return [...state.data].filter(
					(e) => typeof e.fechaDevolucion === undefined
				);
			},
		},
	},
});
