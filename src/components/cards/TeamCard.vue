<script setup lang="ts">
import BaseCard from './BaseCard.vue';
import { type Team } from '@/interfaces/Team.ts';

defineProps<{
    team: Team
}>()
</script>
<template>
    <div class="card-team">
        <BaseCard>
            <img :src="team.crest" :alt="`Escudo ${team.name}`">
            <p>{{ team.name }}</p>
            <p>
                <span>{{ team.tla }}</span>
            </p>
        </BaseCard>
    </div>
</template>
<style scoped>
.card-team {
    text-align: center;
    background-color: #f5f5f5;
    border-radius: 0.5vw;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 14rem;
    width: 11rem;
    padding: 0.5vw;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.card-team:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.card-team img {
    height: 4.5rem;
    margin-bottom: 0.5vw;
}

.card-team p {
    font-size: 0.9rem;
}

.card-team p span {
    font-size: 0.8rem;
    color: rgb(0, 0, 0, 0.75);
}
</style>