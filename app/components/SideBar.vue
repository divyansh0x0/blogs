<script setup lang="ts">
import { buildFileTree, getSortedChildren, type DirectoryNode } from "~/lib/buildtree";
import PathTreeNode from "~/components/PathTreeNode.vue";

const route = useRoute();

const { data: queryResult } = await useAsyncData("navigation", () =>
    queryCollection("content").all()
);

const tree = computed(() => {
    const items = queryResult.value;
    if (!items) return null;

    const paths: [string, string][] = items.map((value) => [value.path, value.title]);
    return buildFileTree(paths);
});

const activeFolderSlug = computed(() => {
    return route.path.split("/").filter(Boolean)[0] ?? null;
});

const activeFolder = computed<DirectoryNode | null>(() => {
    if (!tree.value || !activeFolderSlug.value) return null;
    const node = tree.value.children[activeFolderSlug.value];
    if (node && node.type === "directory") {
        return node;
    }
    return null;
});

const activeChildren = computed(() => {
    return activeFolder.value ? getSortedChildren(activeFolder.value) : [];
});
</script>

<template>
    <div class="nav-container">
        <nav>
            <NuxtLink class="back-link" to="/">
                <Icon name="ic:outline-arrow-back" class="back-icon" />
                <span>All Topics</span>
            </NuxtLink>

            <template v-if="activeFolder">
                <h2 class="folder-title">{{ activeFolder.name }}</h2>
                <ul class="path-tree">
                    <PathTreeNode
                        v-for="node in activeChildren"
                        :key="node.slug"
                        :node="node"
                    />
                </ul>
            </template>
        </nav>
    </div>
</template>

<style scoped>
.nav-container {
    width: 100%;
    height: 100%;
}

nav {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-sm);
    padding: var(--padding-lg) var(--padding-md);
}

.back-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--color-on-surface-variant);
    padding: 6px 8px;
    border-radius: var(--border-radius-sm);
    width: fit-content;
    transition: color var(--transition-speed-fast) ease,
        background-color var(--transition-speed-fast) ease;
}

.back-link:hover {
    color: var(--color-primary);
    background-color: var(--color-surface-container-high);
}

.back-icon {
    font-size: 1rem;
}

.folder-title {
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: var(--color-on-surface-variant);
    padding: 8px 8px 4px 8px;
    border-bottom: 1px solid var(--color-outline-variant);
    margin-bottom: 4px;
}

.path-tree {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 0;
    margin: 0;
}
</style>
