<script setup lang="ts">
import SearchBox from "~/components/SearchBox.vue";

defineProps<{
    showIndexToggle?: boolean;
    indexOpen?: boolean;
}>();

const emit = defineEmits<{
    (e: "toggle-index"): void;
}>();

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
        <div class="left-group">
            <button
                v-if="showIndexToggle"
                type="button"
                class="icon-btn"
                :aria-label="indexOpen ? 'Hide index' : 'Show index'"
                :aria-expanded="indexOpen"
                :title="indexOpen ? 'Hide index' : 'Show index'"
                @click="emit('toggle-index')"
            >
                <Icon name="ic:outline-menu" />
            </button>
            <NuxtLink class="brand" to="/">Divyansh Singh</NuxtLink>
        </div>

        <div class="toolbar">
            <SearchBox class="search-box" />
            <button
                class="icon-btn"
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
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 var(--padding-lg);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-md);
}

.left-group {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
}

.brand {
    font-size: 1rem;
    font-weight: 600;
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
    gap: 8px;
    width: 100%;
    max-width: 340px;
}

.search-box {
    flex: 1;
    min-width: 0;
}

.icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    border-radius: var(--border-radius-md);
    background-color: transparent;
    color: var(--color-on-surface-variant);
    font-size: 1.15rem;
}

.icon-btn:hover {
    background-color: var(--color-surface);
    color: var(--color-primary);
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
        max-width: 200px;
    }
}
</style>
