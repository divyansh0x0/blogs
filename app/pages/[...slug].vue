<script setup lang="ts">
import { FILE_DISPLAY_NAMES } from "~/lib/buildtree";

const route = useRoute();

const { data: page } = await useAsyncData("page-" + route.path, () => {
    return queryCollection("content").path(route.path).first();
});

if (!page.value) {
    throw createError({
        statusCode: 404,
        statusMessage: "Page not found",
        fatal: true,
    });
}

const pageTitle = computed(() => {
    return FILE_DISPLAY_NAMES[route.path] ?? page.value?.title ?? "Untitled";
});
</script>

<template>
    <div class="blog-wrapper" v-if="page">
        <article class="blog">
            <h1>{{ pageTitle }}</h1>
            <ContentRenderer class="content" :value="page.body" />
        </article>
        <ClientOnly>
            <Teleport to="#right-sidebar-toc">
                <TableOfContent
                    class="toc"
                    v-if="page.body.toc && page.body.toc.links.length > 0"
                    :links="page.body.toc.links"
                />
            </Teleport>
        </ClientOnly>
    </div>
</template>

<style scoped>
.blog-wrapper {
    position: relative;
    width: 100%;
    display: flex;
    justify-content: center;
}

.blog {
    position: relative;
    width: 100%;
    max-width: 72ch;
    margin: 0 auto;
    padding: 36px 0 64px;
}

h1 {
    font-size: 2.15rem;
    line-height: 1.2;
    padding-bottom: 18px;
    margin-bottom: 18px;
    border-bottom: 1px solid var(--color-outline-variant);
}
</style>
