<script setup lang="ts">
const props = defineProps<{
    icon: String
    text: String
    class: 'primary' | 'secondary'
}>()
</script>
<template>
    <button :class="props.class">
        <img :src="`${props.icon}`" alt="ícone botão">
        {{ props.text }}
    </button>
</template>
<style scoped>
button {
    display: flex;
    border-radius: 0.25vw;
    height: 2.75vw;
    width: 11vw;
    justify-content: center;
    align-items: center;
    font-size: 0.9rem;
}

button img {
    height: 1.6vw;
    margin-right: 0.5vw;
}

.primary {
    background-color: #fff;
    color: #a31818;
}

.secondary {
    background-color: #ca0c0c;
    color: #fff;
    border: 1px solid #fff;
}
</style>