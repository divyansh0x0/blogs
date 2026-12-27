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

    const files = items.map((value) => ({
        path: value.path,
        stem: value.stem ?? value.path,
    }));
    const tree = buildFileTree(files);

    return getSortedChildren(tree)
        .filter((node): node is DirectoryNode => node.type === "directory")
        .map((dir) => ({
            slug: dir.slug,
            name: dir.name,
            count: countFiles(dir),
            to: getFirstFilePath(dir) ?? "/",
        }));
});
</script>

<template>
    <div class="home">
        <header class="home-header">
            <h1>Notes</h1>
        </header>

        <section class="folder-grid" aria-label="Topics">
            <NuxtLink
                v-for="folder in folders"
                :key="folder.slug"
                :to="folder.to"
                class="folder-card"
            >
                <span class="folder-name">{{ folder.name }}</span>
                <span class="folder-count">
                    {{ folder.count }} {{ folder.count === 1 ? "note" : "notes" }}
                </span>
            </NuxtLink>
        </section>
    </div>
</template>

<style scoped>
.home {
    width: 100%;
    padding: 40px 0 64px;
}

.home-header {
    margin-bottom: 24px;
}

.home-header h1 {
    font-size: 1.75rem;
    font-weight: 600;
    color: var(--color-primary);
}

.folder-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 12px;
}

.folder-card {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 18px 20px;
    border-radius: var(--border-radius-md);
    background-color: var(--color-surface);
}

.folder-card:hover {
    background-color: var(--color-surface-hover);
}

.folder-name {
    font-size: 1rem;
    font-weight: 600;
    color: var(--color-primary);
    line-height: 1.35;
}

.folder-count {
    font-size: 0.85rem;
    color: var(--color-on-surface-variant);
}
</style>
