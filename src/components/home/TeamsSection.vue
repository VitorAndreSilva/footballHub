<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useTeamStore } from '@/stores/teams';
import TeamCard from '../cards/TeamCard.vue';

const teamStore = useTeamStore();

onMounted(() => {
    teamStore.getTeams();
})

const teams = computed(() => {
    return teamStore.teams; 
})
</script>
<template>
    <section class="teams-section">
        <h2>Meet the teams</h2>
        <div class="teams-cards">
            <div class="team-card" v-for="team in teams" :key="team.id">
                <TeamCard :team="team" />
            </div>
        </div>
        <p>
            <span class="see-more">See more</span>
        </p>
    </section>
</template>
<style scoped>
.teams-section {
    background-color: #fff;
    padding: 2.5vw 0;
    text-align: center;
}

.teams-cards {
    display: flex;
    margin: 2vw 0;
    overflow-x: auto;
    scroll-behavior: smooth;
}

/* barra inteira */
.teams-cards::-webkit-scrollbar {
  height: 8px;
}

/* trilha */
.teams-cards::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 999px;
}

/* thumb (a parte móvel) */
.teams-cards::-webkit-scrollbar-thumb {
  background: #ca0c0c;
  border-radius: 999px;
}

/* hover */
.teams-cards::-webkit-scrollbar-thumb:hover {
  background: #a30a0a;
}

.team-card {
    margin: 1vw;
}

.see-more {
    color: #ca0c0c;
    text-decoration: underline;
    cursor: pointer;
}

.teams-section p {
    margin: 3vw;
}
</style>