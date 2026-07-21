<script setup lang="ts">
import BaseCard from './BaseCard.vue';
import { type Match } from '@/interfaces/Match.ts';

defineProps<{
    match: Match
}>()
</script>
<template>
    <BaseCard>
        <div class="head">
            <p>{{ match.utcDate }}</p>
        </div>
        <div class="game">
            <div class="home">
                <img :src="match.homeTeam.crest" alt="Time da casa">
                <p>{{ match.homeTeam.name }}</p>
            </div>
            <div class="result">
                <p>{{ match.score.fullTime.home }}</p>
                <p>X</p>
                <p>{{ match.score.fullTime.away }}</p>
            </div>
            <div class="away">
                <img :src="match.awayTeam.crest" alt="Time de fora">
                <p>{{ match.awayTeam.name }}</p>
            </div>
        </div>
    </BaseCard>
</template>
<style scoped>
.head {
    background-color: #ca0c0c;
    color: #fff;
    border-radius: 0.5vw 0.5vw 0 0;
    height: 3vw;
    display: flex;
    justify-content: center;
    align-items: center;
}

.game {
    display:grid;
    grid-template-columns: 1fr auto 1fr;
    background-color: #fff;
    border-radius: 0 0 0.5vw 0.5vw;
    height: 8vw;
    align-items: center;
    padding: 2vw 3vw;
}

.game img {
    width: 4rem;
    object-fit: contain;
}

.result {
    display: flex;
    align-items: center;
    justify-content: center;
}

.result p {
    color: #ca0c0c;
    font-weight: bolder;
    font-size: 1.5rem;
    margin: 0 0.25vw;
}

.home, .away {
    text-align: center;
    align-items: center;
    font-size: 0.9rem;
    font-weight: bold;
}


</style>