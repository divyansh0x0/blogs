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
                <Icon
                    name="ic:outline-keyboard-arrow-right"
                    class="chevron"
                    :class="{ open: isOpen }"
                />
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
    padding: 6px 10px;
    border-radius: var(--border-radius-sm);
    font-size: 0.9rem;
    font-weight: 450;
    line-height: 1.35;
    color: var(--color-on-surface-variant);
    transition: background-color var(--transition-speed-fast) ease,
        color var(--transition-speed-fast) ease;
}

.file-link:hover {
    background-color: var(--color-surface-container-high);
    color: var(--color-on-surface);
}

.file-link.router-link-exact-active {
    background-color: var(--color-accent-subtle);
    color: var(--color-accent);
    font-weight: 600;
}

.folder-toggle {
    display: flex;
    align-items: center;
    gap: 4px;
    width: 100%;
    padding: 6px 8px;
    border-radius: var(--border-radius-sm);
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--color-on-surface);
    text-align: left;
    transition: background-color var(--transition-speed-fast) ease;
}

.folder-toggle:hover {
    background-color: var(--color-surface-container-high);
}

.chevron {
    flex-shrink: 0;
    font-size: 1.1rem;
    color: var(--color-on-surface-variant);
    transition: transform var(--transition-speed-fast) ease;
}

.chevron.open {
    transform: rotate(90deg);
}

.folder-children {
    list-style: none;
    padding-left: 14px;
    margin: 2px 0 6px 11px;
    border-left: 1px solid var(--color-outline-variant);
    display: flex;
    flex-direction: column;
    gap: 2px;
}
</style>
