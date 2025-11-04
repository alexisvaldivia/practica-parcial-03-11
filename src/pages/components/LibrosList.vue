<script setup lang="ts">
import { computed } from 'vue';
import { useBibliotecaStore } from '../../stores/biblioteca.store';
import LibrosForm from './LibrosForm.vue';

const store = useBibliotecaStore();

const librosByTitulo = computed(() => {
    return store.getByPaginas;
})

</script>

<template>
    <h2>Lista de Libros</h2>
    <ul>
        <li v-for="libro in librosByTitulo" :key="libro.id">Titulo: {{ libro.titulo }}</li>
    </ul>

    <LibrosForm />
</template>