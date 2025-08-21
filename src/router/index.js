import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue'; // Din eksisterende side
import TheProfile from '../views/TheProfilePage.vue'; // Den nye siden

const routes = [
    { path: '/', component: HomePage },
    { path: '/profiles', component: TheProfile },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;