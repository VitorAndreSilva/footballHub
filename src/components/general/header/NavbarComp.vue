<script setup lang="ts">
import { RouterLink } from 'vue-router';

</script>
<template>
    <nav>
        <ul>
            <RouterLink to="/">
                <li>Home</li>
            </RouterLink>
            <RouterLink to="/">
                <li>Jogos</li>
            </RouterLink>
            <RouterLink to="/">
                <li>Equipes</li>
            </RouterLink>
            <RouterLink to="/">
                <li>Sobre nós</li>
            </RouterLink>
        </ul>
    </nav>
</template>
<style scoped>
* {
    color: #ca0c0c;
}

nav ul {
    display: flex;
    align-items: center;
}

nav ul li {
    margin-left: 3.5vw;
    margin-top: 0.5vw;
}

</style>