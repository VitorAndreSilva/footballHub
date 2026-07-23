<script setup lang="ts">
import BaseCard from './BaseCard.vue'
import { type Match } from '@/interfaces/Match.ts'

defineProps<{
  match: Match
}>()
</script>
<template>
  <BaseCard>
    <div class="match">
      <div class="head">
        <p>{{ match.utcDate }}</p>
      </div>
      <div class="game">
        <div class="home">
          <img :src="match.homeTeam.crest" alt="Time da casa" />
          <p>{{ match.homeTeam.name }}</p>
        </div>
        <div class="result">
          <p>{{ match.score.fullTime.home }}</p>
          <p>-</p>
          <p>{{ match.score.fullTime.away }}</p>
        </div>
        <div class="away">
          <img :src="match.awayTeam.crest" alt="Time de fora" />
          <p>{{ match.awayTeam.name }}</p>
        </div>
      </div>
    </div>
  </BaseCard>
</template>
<style scoped>
.match {
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
    border-radius: 0.5vw 0.5vw 0.5vw 0.5vw;
}

.match:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.head {
  background-color: #ca0c0c;
  color: #fff;
  height: 3vw;
  display: flex;
  justify-content: center;
  align-items: center;
}

.game {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  background-color: #fff;
  height: 8vw;
  align-items: center;
  padding: 2vw 3vw;
}

.game img {
  max-width: 3rem;
  min-width: 3rem;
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
  font-size: 1.25rem;
  margin: 0 0.25vw;
}

.home,
.away {
  text-align: center;
  align-items: center;
  font-size: 0.9rem;
  font-weight: bold;
}
</style>
