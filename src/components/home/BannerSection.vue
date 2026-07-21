<script setup lang="ts">
import BaseButton from '../buttons/BaseButton.vue';
</script>
<template>
  <section>
    <img src="/public/images/campo.webp" alt="Campo ilustrativo" />
    <div class="text">
      <div class="content">
        <h1>EXPERIENCE MY FOOTBALL TEAMS</h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Facilis ipsam sequi sed cumque temporibus eveniet. Error, ratione eveniet, doloribus numquam a qui voluptatum fugit aliquam blanditiis placeat omnis. Suscipit, explicabo?</p>
        <div class="buttons">
          <span>
            <BaseButton class="primary" icon="public/images/rocket_launch.svg" text="Get Started" />
          </span>
          <span>
            <BaseButton class="secondary" icon="public/images/resume.svg" text="Watch Demo" />
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
section {
  display: flex;
  align-items: center;
  background-color: #ca0c0c;
  color: #fff;
  gap: 1rem;
}

.text {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.content {
  text-align: start;
  padding: 6vw 8vw;
}

.content p {
  margin-top: 1vw;
  line-height: 1.25;
}

.buttons {
  display: flex;
  justify-content: center;
}

.buttons span {
  margin-top: 2vw;
  margin-right: 2vw;
}
</style>
