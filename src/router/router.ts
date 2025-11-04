import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import LibrosList from '../pages/components/LibrosList.vue';
import LibrosForm from '../pages/components/LibrosForm.vue';

const routes = [
	{
		path: '/',
		component: Home,
		children: [
			{ path: '', component: LibrosList },
			{ path: '/form', component: LibrosForm },
		],
	},
];

const router = createRouter({
	routes,
	history: createWebHistory(),
});

export default router;
