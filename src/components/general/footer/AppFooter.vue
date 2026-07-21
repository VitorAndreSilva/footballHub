<template>
    <footer>
        <div>
            <slot name="head" />
        </div>
        <div>
            <slot name="main" />
        </div>
        <div>
            <slot name="foot" />
        </div>
    </footer>
</template>
<style scoped>
footer {
    background-color: #ca0c0c;
    margin-top: 5vw;
    color: #fff;
}
</style>