<script setup lang="ts">
import { computed, onMounted } from 'vue';
import MatchCard from '../cards/MatchCard.vue';
import { useMatchStore } from '@/stores/matches.ts';

const matchStore = useMatchStore()

onMounted(() => {
    matchStore.getMatches()
})

const matches = computed(() => {
    return matchStore.matches.slice(-7).reverse()
})
</script>
<template>
    <section class="games-section">
        <div class="games-card">
            <MatchCard v-for="match in matches" :key="match.id" :match="match" />
        </div>
    </section>
</template>
<style scoped>
.games-section {
    margin: 1vw 0 1vw 1vw;
}
.games-card {
    display:flex;
    overflow-x:auto;
    gap:2rem;
    scroll-behavior:smooth;
    padding: 0 1vw 1vw 0;
}

/* barra inteira */
.games-card::-webkit-scrollbar {
  height: 8px;

}

/* trilha */
.games-card::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 999px;
}

/* thumb (a parte móvel) */
.games-card::-webkit-scrollbar-thumb {
  background: #ca0c0c;
  border-radius: 999px;
}

/* hover */
.games-card::-webkit-scrollbar-thumb:hover {
  background: #a30a0a;
}
</style>