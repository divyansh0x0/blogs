<script lang="ts" setup>
interface ContentLink {
    id: string;
    depth: number;
    text: string;
}

const props = defineProps<{
    links?: ContentLink[];
}>();
</script>

<template>
    <div class="toc" v-if="props.links && props.links.length > 0">
        <h2>On this page</h2>
        <ul>
            <li
                v-for="link in props.links"
                :key="link.id"
                :style="{ paddingLeft: `${Math.max(0, link.depth - 2) * 12}px` }"
            >
                <a :href="`#${link.id}`">{{ link.text }}</a>
            </li>
        </ul>
    </div>
</template>

<style scoped>
.toc {
    width: 100%;
}

h2 {
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--color-on-surface-variant);
    letter-spacing: 0.04em;
    margin-bottom: 10px;
}

ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

li {
    display: block;
    line-height: 1.35;
}

a {
    font-size: 0.86rem;
    color: var(--color-on-surface-variant);
    text-decoration: none;
    transition: color var(--transition-speed-fast) ease;
}

a:hover {
    color: var(--color-accent);
}
</style>
