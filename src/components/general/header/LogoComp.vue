<script setup lang="ts">
import { RouterLink } from 'vue-router';

</script>
<template>
    <RouterLink to="/">
        <h1>
            <span>
                <img src="/public/images/icon.svg" alt="Ícone do site">
            </span>
            <p>FootballHub</p>
        </h1>
    </RouterLink>
</template>
<style scoped>
h1 {
    color: #ca0c0c;
    display: flex;
    align-items: center;
    font-size: 1.25rem;
}

h1 span img {
    height: 1.7rem;
    margin-right: 0.5vw;
}

</style>