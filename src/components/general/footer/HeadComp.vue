<script setup lang="ts">
import LogoComp from './LogoComp.vue';
</script>
<template>
    <section class="head">
        <div class="media">
            <nav>
                <ul>
                    <li>
                        <p>
                            <i class="fa-brands fa-x-twitter"></i>
                        </p>
                    </li>
                    <li>
                        <p><i class="fa-brands fa-instagram"></i></p>
                    </li>
                    <li>
                        <p><i class="fa-brands fa-youtube"></i></p>
                    </li>
                </ul>
            </nav>
        </div>
        <div class="logo">
            <LogoComp />
        </div>
        <div class="team">
            <p>Monitoria de Informática</p>
        </div>
    </section>
</template>
<style scoped>
.head {
    height: 2.3vw;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.4vw 3vw;
    border-bottom: 1px solid #fff;
}

.head .media nav ul {
    font-size: 1.1rem;
    display: flex;
}

.head .media nav ul li {
    margin-right: 0.5vw;
}

.head .team {
    font-size: 0.9rem;
}
</style>