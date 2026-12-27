<script setup lang="ts">
import {
    buildFileTree,
    countFiles,
    getFirstFilePath,
    getSortedChildren,
    type DirectoryNode,
} from "~/lib/buildtree";

const { data: queryResult } = await useAsyncData("home-navigation", () =>
    queryCollection("content").all()
);

const folders = computed(() => {
    const items = queryResult.value;
    if (!items) return [];

    const paths: [string, string][] = items.map((value) => [value.path, value.title]);
    const tree = buildFileTree(paths);

    return getSortedChildren(tree)
        .filter((node): node is DirectoryNode => node.type === "directory")
        .map((dir) => {
            const total = countFiles(dir);
            const firstPath = getFirstFilePath(dir) ?? "/";
            return {
                slug: dir.slug,
                name: dir.name,
                count: total,
                to: firstPath,
            };
        });
});
</script>

<template>
    <div class="home">
        <header class="home-header">
            <h1>Notes</h1>
            <p class="subtitle">Browse topics by folder.</p>
        </header>

        <section class="folder-grid" aria-label="Topics">
            <NuxtLink
                v-for="folder in folders"
                :key="folder.slug"
                :to="folder.to"
                class="folder-card"
            >
                <div class="card-top">
                    <Icon name="ic:outline-folder" class="folder-icon" />
                    <Icon name="ic:outline-arrow-forward" class="arrow-icon" />
                </div>
                <h2 class="folder-name">{{ folder.name }}</h2>
                <p class="folder-count">
                    {{ folder.count }} {{ folder.count === 1 ? "note" : "notes" }}
                </p>
            </NuxtLink>
        </section>
    </div>
</template>

<style scoped>
.home {
    width: 100%;
    max-width: 1040px;
    margin: 0 auto;
    padding: 40px 0 64px;
}

.home-header {
    margin-bottom: 32px;
}

.home-header h1 {
    font-size: 2.25rem;
    font-weight: 700;
    color: var(--color-primary);
    margin-bottom: 6px;
}

.subtitle {
    font-size: 1rem;
    color: var(--color-on-surface-variant);
}

.folder-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: var(--spacing-md);
}

.folder-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 20px;
    border-radius: var(--border-radius-lg);
    background-color: var(--color-surface);
    border: 1px solid var(--color-outline-variant);
    transition: border-color var(--transition-speed) ease,
        background-color var(--transition-speed) ease,
        transform var(--transition-speed) ease;
}

.folder-card:hover {
    border-color: var(--color-accent);
    background-color: var(--color-surface-container-high);
    transform: translateY(-2px);
}

.card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.folder-icon {
    font-size: 1.5rem;
    color: var(--color-accent);
}

.arrow-icon {
    font-size: 1.15rem;
    color: var(--color-on-surface-variant);
    transition: transform var(--transition-speed) ease,
        color var(--transition-speed) ease;
}

.folder-card:hover .arrow-icon {
    color: var(--color-accent);
    transform: translateX(3px);
}

.folder-name {
    font-size: 1.15rem;
    font-weight: 650;
    color: var(--color-primary);
    line-height: 1.3;
}

.folder-count {
    font-size: 0.875rem;
    color: var(--color-on-surface-variant);
}
</style>
