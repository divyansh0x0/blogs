<script setup lang="ts">
import { getSortedChildren, type TreeNode } from "@/lib/buildtree";

const props = defineProps<{
    node: TreeNode;
}>();

const isOpen = ref(true);

const children = computed(() => {
    if (props.node.type !== "directory") return [];
    return getSortedChildren(props.node);
});
</script>

<template>
    <li class="tree-item">
        <NuxtLink
            v-if="node.type === 'file'"
            class="file-link"
            :to="node.path"
        >
            {{ node.name }}
        </NuxtLink>

        <div v-else class="folder-group">
            <button
                type="button"
                class="folder-toggle"
                :aria-expanded="isOpen"
                @click="isOpen = !isOpen"
            >
                <span class="marker">{{ isOpen ? "▾" : "▸" }}</span>
                <span>{{ node.name }}</span>
            </button>

            <ul v-show="isOpen" class="folder-children">
                <PathTreeNode
                    v-for="child in children"
                    :key="child.slug"
                    :node="child"
                />
            </ul>
        </div>
    </li>
</template>

<style scoped>
.tree-item {
    list-style: none;
    width: 100%;
}

.file-link {
    display: block;
    padding: 5px 8px;
    border-radius: var(--border-radius-sm);
    font-size: 0.9rem;
    line-height: 1.4;
    color: var(--color-on-surface-variant);
}

.file-link:hover {
    background-color: var(--color-surface);
    color: var(--color-on-surface);
}

.file-link.router-link-exact-active {
    background-color: var(--color-surface);
    color: var(--color-accent);
    font-weight: 500;
}

.folder-toggle {
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    padding: 5px 8px;
    border-radius: var(--border-radius-sm);
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--color-on-surface);
    text-align: left;
}

.folder-toggle:hover {
    background-color: var(--color-surface);
}

.marker {
    flex-shrink: 0;
    width: 12px;
    font-size: 0.78rem;
    color: var(--color-on-surface-variant);
}

.folder-children {
    list-style: none;
    padding-left: 16px;
    margin: 2px 0 6px 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
}
</style>
