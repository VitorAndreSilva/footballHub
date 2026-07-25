<script setup lang="ts">
import BaseCard from './BaseCard.vue'
import { type Match } from '@/interfaces/Match.ts'
import { formatDate, formatHour, isToday } from '@/utils/date.ts';

defineProps<{
  match: Match
}>()
</script>
<template>
  <BaseCard>
    <div class="match">
      <div class="team">
        <div class="home">
          <img :src="match.homeTeam.crest" alt="Time da casa" />
          <p>
            <span>{{ match.homeTeam.shortName }}</span>
          </p>
          <p>{{ match.score.fullTime.home }}</p>
        </div>
        <div class="away">
          <img :src="match.awayTeam.crest" alt="Time de fora" />
          <p>{{ match.awayTeam.shortName }}</p>
          <p>{{ match.score.fullTime.away }}</p>
        </div>
      </div>
      <div class="datetime">
        <p v-if="isToday(match.utcDate)">Hoje</p>
        <p v-else>{{ formatDate(match.utcDate) }}</p>
        <p>{{ formatHour(match.utcDate) }}</p>
      </div>
    </div>
  </BaseCard>
</template>
<style scoped>
.match {
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
    border-radius: 0.5vw 0.5vw 0.5vw 0.5vw;
    background-color: #fff;
    width: 26vw;
    min-height: 11vw;
    padding: 2vw;
    display: flex;
    align-items: center;
    justify-content: space-between;
    text-align: center;
}

.match:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.home,
.away {
  display: flex;
  justify-content: start;
  align-items: center;
}

.home img, .away img {
  width: 2rem;
  height: 2rem;
  max-width: 3rem;
  max-height: 3rem;
  object-fit: contain;
}

.home p, .away p {
  margin: 0.75vw 0.5vw;
}

.datetime p {
  font-size: 0.95rem;
  font-weight: 550;
}
</style>
