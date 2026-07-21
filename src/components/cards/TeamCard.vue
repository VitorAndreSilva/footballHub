<script setup lang="ts">
import BaseCard from './BaseCard.vue';
import { type Team } from '@/interfaces/Team.ts';

defineProps<{
    team: Team
}>()
</script>
<template>
    <BaseCard>
        <img :src="team.crest" :alt="`Escudo ${team.name}`">
        <p>{{ team.name }}</p>
    </BaseCard>
</template>