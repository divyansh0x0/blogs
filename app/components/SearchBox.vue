<script setup lang="ts">
import Fuse from "fuse.js";

const query = ref("");
const isOpen = ref(false);

const { data } = await useAsyncData("search-data", () =>
    queryCollectionSearchSections("content")
);

const fuse = computed(() =>
    new Fuse(data.value ?? [], {
        keys: ["title", "content"],
        threshold: 0.35,
    })
);

const results = computed(() => {
    const q = query.value.trim();
    if (!q) return [];
    return fuse.value.search(q).slice(0, 10);
});

function closeSearch() {
    isOpen.value = false;
}

function selectResult() {
    isOpen.value = false;
    query.value = "";
}
</script>

<template>
    <div role="search" class="search">
        <div class="input-wrap">
            <Icon name="ic:outline-search" class="search-icon" />
            <input
                v-model="query"
                type="search"
                placeholder="Search..."
                @focus="isOpen = true"
                @blur="closeSearch"
                @keydown.esc="closeSearch"
            />
        </div>

        <ul class="result-container" v-if="isOpen && results.length > 0">
            <li v-for="link in results" :key="link.item.id">
                <NuxtLink
                    class="search-result"
                    :to="link.item.id"
                    @mousedown.prevent
                    @click="selectResult"
                >
                    <h6>{{ link.item.title }}</h6>
                    <p v-if="link.item.content">
                        {{ link.item.content.slice(0, 80) }}<span v-if="link.item.content.length > 80">...</span>
                    </p>
                </NuxtLink>
            </li>
        </ul>

        <div class="result-container empty-state" v-else-if="isOpen && query.trim()">
            No results found
        </div>
    </div>
</template>

<style scoped>
.search {
    position: relative;
    width: 100%;
}

.input-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 34px;
    padding: 0 10px;
    background-color: var(--color-surface);
    border-radius: var(--border-radius-md);
}

.search-icon {
    flex-shrink: 0;
    font-size: 1rem;
    color: var(--color-on-surface-variant);
}

input {
    width: 100%;
    height: 100%;
    background-color: transparent;
    font-size: 0.9rem;
    color: var(--color-on-surface);
}

input::placeholder {
    color: var(--color-on-surface-variant);
}

.result-container {
    list-style: none;
    position: absolute;
    top: calc(100% + 6px);
    right: 0;
    width: min(440px, 85vw);
    max-height: 60vh;
    overflow-y: auto;
    background-color: var(--color-surface);
    border-radius: var(--border-radius-md);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
    padding: 6px;
    z-index: 1000;
}

.dark .result-container {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
}

li {
    margin: 0;
}

.search-result {
    display: block;
    padding: 9px 12px;
    border-radius: var(--border-radius-sm);
    text-decoration: none;
}

.search-result:hover {
    background-color: var(--color-surface-hover);
}

.search-result h6 {
    font-size: 0.92rem;
    font-weight: 600;
    color: var(--color-primary);
    margin: 0 0 2px 0;
}

.search-result p {
    margin: 0;
    color: var(--color-on-surface-variant);
    font-size: 0.82rem;
    line-height: 1.4;
}

.empty-state {
    padding: 16px;
    color: var(--color-on-surface-variant);
    font-size: 0.9rem;
    text-align: center;
}
</style>
