import { defineStore } from 'pinia';
import { usePrestamoStore } from './prestamo.store.ts';
import type { Usuario } from '../models/modelos.ts';

const prestamoStore = usePrestamoStore();

interface UsuarioState {
	loading: boolean;
	data: Usuario[];
	error: string | null;
}

const useUsuarioStore = defineStore('usuario', {
	state: (): UsuarioState => ({
		loading: true,
		data: [],
		error: null,
	}),

	actions: {
		registrarUsuario(usuario: Usuario) {
			const existente = this.data.some((e) => e.id === usuario.id);

			if (!existente) this.data.push(usuario);
		},
	},
});
