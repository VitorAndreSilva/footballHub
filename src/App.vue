<script setup lang="ts">
import { RouterView } from 'vue-router';
import { AppHeader } from './components/general/header/index.ts';
import { AppFooter } from './components/general/footer/index.ts';

// Header
import Logo from './components/general/header/LogoComp.vue';
import Navbar from './components/general/header/NavbarComp.vue';
import Signin from './components/general/header/SigninComp.vue';

// Footer
import HeadComp from './components/general/footer/HeadComp.vue';
import MainComp from './components/general/footer/MainComp.vue';
import FootComp from './components/general/footer/FootComp.vue';
</script>
<template>
  <AppHeader>
    <template #logo>
      <Logo />
    </template>
    <template #navbar>
      <Navbar />
    </template>
    <template #button>
      <Signin />
    </template>
  </AppHeader>
  <RouterView />
  <AppFooter>
    <template #head>
      <HeadComp />
    </template>
    <template #main>
      <MainComp />
    </template>
    <template #foot>
      <FootComp />
    </template>
  </AppFooter>
</template>