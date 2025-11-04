<script setup lang="ts">
import { ref } from 'vue';
import type { Libro } from '../../models/modelos';
import LibrosList from './LibrosList.vue';
import { useBibliotecaStore } from '../../stores/biblioteca.store';

const store = useBibliotecaStore();

const libroForm = ref<Libro>({
    id: 0,
    titulo: '',
    autor: '',
    paginas: 0,
    categoriaId: 1,
    fechaRegistro: '',
    disponible: true
})

const handleSubmit = () => {
    store.addLibro(libroForm.value)
    console.log('libro agregado');

}
</script>

<template>
    <h2>Agregar Libros</h2>

    <form @submit.prevent="handleSubmit">
        <input type="number" placeholder="id" v-model="libroForm.id">
        <input type="text" placeholder="titulo" v-model="libroForm.titulo">
        <input type="text" placeholder="autor" v-model="libroForm.autor">
        <input type="number" placeholder="paginas" v-model="libroForm.paginas">
        <input type="submit" value="Agregar Libro">
    </form>

</template>