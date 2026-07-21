<script setup lang="ts">
import BaseCard from '../cards/BaseCard.vue'
import { type Card } from '@/interfaces/Card.ts'

const cards: Card[] = [
  {
    id: 1,
    icon: '/public/images/home/shoe.svg',
    description: '10,000+ Players',
  },
  {
    id: 2,
    icon: '/public/images/home/team.svg',
    description: '500+ Clubs'
  },
  {
    id: 3,
    icon: '/public/images/home/match.svg',
    description: '100+ matches'
  },
  // {
  //   id: 4,
  //   icon: '/public/images/home/shoe.svg',
  //   description: '10,000+ Players',
  // },
  // {
  //   id: 5,
  //   icon: '/public/images/home/team.svg',
  //   description: '500+ Clubs'
  // },
  // {
  //   id: 6,
  //   icon: '/public/images/home/match.svg',
  //   description: '100+ matches'
  // }
]
</script>
<template>
  <section class="about">
    <h2>
      <img src="/public/images/icon.svg" alt="Ícone do site" />
      <p>Enjoy out benefits</p>
    </h2>
    <div class="cards">
      <BaseCard v-for="card in cards" :key="card.id">
        <div class="card">
          <img :src="card.icon" :alt="card.description" />
          <p>{{ card.description }}</p>
        </div>
      </BaseCard>
    </div>
  </section>
</template>
<style scoped>
.about {
  border-radius: 1vw;
  background-color: #fff;
  text-align: center;
  margin: 3.5vw 11.5vw;
  padding: 1vw;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

h2 p {
  font-size: 85%;
  margin-top: 1vw;
}

.cards {
    display: flex;
    justify-content: center;
}

.card {
  margin: 2vw;
  background-color: #f5f5f5;
  padding: 4vw 5vw;
  border-radius: 0.5vw;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.cards img {
  height: 3rem;
  margin-bottom: 0.65vw;
}

.cards p {
  font-size: 1.15rem;
}
</style>
