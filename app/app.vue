<template>
    <NuxtRouteAnnouncer />
    <div class="app-shell">
        <header class="top-bar">
            <Navbar />
        </header>

        <div class="page-layout" :class="{ 'is-home': isHome }">
            <aside class="zone-left" v-if="!isHome">
                <SideBar />
            </aside>

            <main class="zone-center">
                <NuxtPage />
            </main>

            <aside class="zone-right" v-if="!isHome">
                <div id="right-sidebar-toc"></div>
            </aside>
        </div>
    </div>
</template>

<script setup lang="ts">
const route = useRoute();
const isHome = computed(() => route.path === "/");
</script>

<style scoped>
.app-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background-color: var(--color-background);
}

.top-bar {
    position: sticky;
    top: 0;
    z-index: 100;
    height: var(--header-height);
    background-color: var(--color-surface);
    border-bottom: 1px solid var(--color-outline-variant);
}

.page-layout {
    flex: 1;
    display: grid;
    grid-template-columns: var(--sidebar-width) minmax(0, 1fr) var(--toc-width);
    width: 100%;
}

.page-layout.is-home {
    grid-template-columns: minmax(0, 1fr);
}

.zone-left,
.zone-right {
    position: relative;
}

.zone-left > *,
.zone-right > * {
    position: sticky;
    top: var(--header-height);
    height: calc(100vh - var(--header-height));
    overflow-y: auto;
}

.zone-left {
    border-right: 1px solid var(--color-outline-variant);
    background-color: var(--color-surface-container-low);
}

.zone-right {
    border-left: 1px solid var(--color-outline-variant);
}

#right-sidebar-toc {
    padding: var(--padding-lg);
}

.zone-center {
    padding: 0 var(--padding-lg);
    min-width: 0;
}

@media (max-width: 1100px) {
    .page-layout {
        grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
    }

    .zone-right {
        display: none;
    }
}

@media (max-width: 768px) {
    .page-layout {
        display: flex;
        flex-direction: column;
    }

    .zone-left > *,
    .zone-right > * {
        position: relative;
        top: 0;
        height: auto;
        overflow-y: visible;
    }

    .zone-left {
        order: 2;
        border-right: none;
        border-top: 1px solid var(--color-outline-variant);
    }

    .zone-center {
        order: 1;
        padding: 0 var(--padding-md);
    }
}
</style>
