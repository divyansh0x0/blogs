<script setup lang="ts">
import SearchBox from "~/components/SearchBox.vue";

const colorMode = useColorMode();
const isDark = computed({
    get() {
        return colorMode.value === "dark";
    },
    set(value: boolean) {
        colorMode.preference = value ? "dark" : "light";
    },
});
</script>

<template>
    <div class="navbar-inner">
        <NuxtLink class="brand" to="/">Divyansh Singh</NuxtLink>

        <div class="toolbar">
            <SearchBox class="search-box" />
            <button
                class="theme-toggle"
                type="button"
                @click="isDark = !isDark"
                :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
                :title="isDark ? 'Light mode' : 'Dark mode'"
            >
                <Icon name="ic:baseline-light-mode" v-if="isDark" />
                <Icon name="ic:round-dark-mode" v-else />
            </button>
        </div>
    </div>
</template>

<style scoped>
.navbar-inner {
    height: 100%;
    width: 100%;
    padding: 0 var(--padding-lg);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-md);
}

.brand {
    font-size: 1.05rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    color: var(--color-primary);
    white-space: nowrap;
    flex-shrink: 0;
}

.brand:hover {
    color: var(--color-accent);
}

.toolbar {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    width: 100%;
    max-width: 380px;
}

.search-box {
    flex: 1;
    min-width: 0;
}

.theme-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    flex-shrink: 0;
    border-radius: var(--border-radius-md);
    border: 1px solid var(--color-outline);
    background-color: var(--color-background);
    color: var(--color-on-surface);
    font-size: 1.15rem;
    transition: background-color var(--transition-speed) ease,
        border-color var(--transition-speed) ease,
        color var(--transition-speed) ease;
}

.theme-toggle:hover {
    background-color: var(--color-surface-container-high);
    border-color: var(--color-secondary);
}

@media (max-width: 600px) {
    .navbar-inner {
        padding: 0 var(--padding-md);
        gap: var(--spacing-sm);
    }

    .brand {
        font-size: 0.95rem;
    }

    .toolbar {
        max-width: 240px;
    }
}
</style>
