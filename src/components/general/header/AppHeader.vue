<script setup lang="ts">
</script>
<template>
    <header class="header">
        <div>
            <slot name="logo" />
        </div>
        <div>
            <slot name="navbar" />
        </div>
        <div>
            <slot name="button" />
        </div>
    </header>
</template>
<style scoped>
header {
    display: flex;
    justify-content: space-between;
    padding: 1vw 9vw;
    background-color: #fff;
}
</style>