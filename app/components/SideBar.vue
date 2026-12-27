<script setup lang="ts">
import { buildFileTree, getSortedChildren, type DirectoryNode } from "~/lib/buildtree";
import PathTreeNode from "~/components/PathTreeNode.vue";

const emit = defineEmits<{
    (e: "navigate"): void;
}>();

const route = useRoute();

const { data: queryResult } = await useAsyncData("navigation", () =>
    queryCollection("content").all()
);

const tree = computed(() => {
    const items = queryResult.value;
    if (!items) return null;

    const files = items.map((value) => ({
        path: value.path,
        stem: value.stem ?? value.path,
    }));
    return buildFileTree(files);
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

function onClick(e: MouseEvent) {
    if ((e.target as HTMLElement)?.closest("a")) {
        emit("navigate");
    }
}
</script>

<template>
    <div class="nav-container" @click="onClick">
        <nav>
            <NuxtLink class="back-link" to="/">← All Topics</NuxtLink>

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
}

nav {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 16px 12px 24px;
}

.back-link {
    font-size: 0.85rem;
    color: var(--color-on-surface-variant);
    padding: 4px 8px;
    border-radius: var(--border-radius-sm);
    width: fit-content;
}

.back-link:hover {
    color: var(--color-primary);
    background-color: var(--color-surface);
}

.folder-title {
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--color-primary);
    padding: 8px 8px 4px 8px;
}

.path-tree {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding: 0;
    margin: 0;
}
</style>
