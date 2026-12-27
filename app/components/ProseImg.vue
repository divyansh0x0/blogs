<script setup lang="ts">
import { joinURL, withLeadingSlash, withTrailingSlash } from "ufo";
import ImageComponent from "#build/mdc-image-component.mjs";

const props = defineProps({
    src: {
        type: String,
        default: "",
    },
    alt: {
        type: String,
        default: "",
    },
    width: {
        type: [String, Number],
        default: undefined,
    },
    height: {
        type: [String, Number],
        default: undefined,
    },
});

const refinedSrc = computed(() => {
    let raw = props.src?.trim() ?? "";
    if (!raw) return "";

    if (/^(?:https?:)?\/\//i.test(raw) || raw.startsWith("data:")) {
        return raw;
    }

    raw = raw.replace(/^(?:\.\.\/)+public\//, "/");
    raw = raw.replace(/^\/?public\//, "/");

    if (raw.startsWith("/") && !raw.startsWith("//")) {
        const base = withLeadingSlash(withTrailingSlash(useRuntimeConfig().app.baseURL));
        if (base !== "/" && !raw.startsWith(base)) {
            return joinURL(base, raw);
        }
    }

    return raw;
});
</script>

<template>
    <component
        :is="ImageComponent"
        class="prose-img"
        :src="refinedSrc"
        :alt="props.alt"
        :width="props.width"
        :height="props.height"
        loading="lazy"
    />
</template>

<style scoped>
.prose-img {
    display: block;
    max-width: 100%;
    height: auto;
    margin: 1.5rem auto;
    border-radius: var(--border-radius-md);
}
</style>
