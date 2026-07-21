<template>
    <section class="main">
        <div>
            <p><i class="fa-solid fa-phone"></i></p>
            <h3>Call Us</h3>
            <p>(48)3785-6237</p>
            <p>(48)2512-4397</p>
        </div>
        <div>
            <p><i class="fa-regular fa-envelope"></i></p>
            <h3>Email</h3>
            <p>admin@admin.com</p>
        </div>
        <div>
            <p><i class="fa-solid fa-map-location"></i></p>
            <h3>Location</h3>
            <p>R. Prof. Eurico Rabelo - Maracanã, Rio de Janeiro - RJ, 20271-150, Brazil</p>
        </div>
    </section>
</template>
<style scoped>
.main {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 4vw;
}

.main div {
    text-align: center;
    width: 20vw;
    line-height: 1.35;
    margin: 0 4vw;
}

.main div p {
    font-size: 0.9rem;
    overflow-wrap: break-word;
    font-weight: 100;
}

.main div p i {
    font-size: 1.75rem;
}

.main div h3 {
    font-size: 1.1rem;
    margin: 0.75vw 0 0.25vw 0;
}
</style>