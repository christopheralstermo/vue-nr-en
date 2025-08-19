import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue'; // Din eksisterende side
import NewPage from '../views/NewPage.vue'; // Den nye siden

const routes = [
    { path: '/', component: HomePage },
    { path: '/new-page', component: NewPage },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;