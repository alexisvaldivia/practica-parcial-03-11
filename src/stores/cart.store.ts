import { defineStore } from 'pinia';
import type { BookInCart, Book } from '../models/Book';

interface CartStateModel {
	loading: boolean;
	data: BookInCart[];
	error: string | null;
}

export const useCartStore = defineStore('cart', {
	state: (): CartStateModel => ({
		loading: true,
		data: [],
		error: null,
	}),
	actions: {
		addBook(libro: BookInCart) {
			const existente = this.data.find((e) => e.id === libro.id);

			if (existente) {
				existente.qty++;
				console.log('Se agrego +1');
			} else {
				this.data.push(libro);
				console.log('Se agrego el libro al carrito');
			}
		},
		removeLibro(libroId: number) {
			const libroInCart = this.data.find((e) => e.id === libroId);
			const indexLibroInCart = this.data.findIndex((e) => e.id === libroId);

			if (libroInCart && libroInCart.qty >= 2) {
				libroInCart.qty--;
			} else if (libroInCart && libroInCart.qty === 1) {
				this.data.splice(indexLibroInCart, 1);
				console.log('Este libro ya no esta en el carrito');
			}
		},
		clearCart() {
			this.data = [];
		},
	},
});
