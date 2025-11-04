export interface Libro {
	id: number;
	titulo: string;
	autor: string;
	paginas: number;
	categoriaId: number;
	fechaRegistro: string;
	disponible: boolean;
}

export interface Usuario {
	id: number;
	nombre: string;
	email: string;
	librosPrestados: number[];
}

export interface Prestamo {
	id: number;
	idLibro: number;
	idUsuario: number;
	fechaPrestamo: string;
	fechaDevolucion?: string;
}

export interface Categoria {
	id: number;
	nombre: string;
	descripcion: string;
}
