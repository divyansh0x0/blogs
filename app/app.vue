<template>
    <NuxtRouteAnnouncer />
    <div class="app-shell">
        <header class="top-bar">
            <Navbar
                :show-index-toggle="!isHome"
                :index-open="isIndexOpen"
                @toggle-index="toggleIndex"
            />
        </header>

        <div
            class="page-layout"
            :class="{
                'is-home': isHome,
                'sidebar-closed': !isHome && !isDesktopSidebarOpen,
            }"
            :style="!isHome && isDesktopSidebarOpen ? { '--active-sidebar-width': sidebarWidth + 'px' } : undefined"
        >
            <!-- Desktop Sidebar -->
            <aside class="zone-left" v-if="!isHome && isDesktopSidebarOpen">
                <SideBar />
                <div
                    class="resize-handle"
                    role="separator"
                    aria-orientation="vertical"
                    aria-label="Resize index sidebar"
                    @mousedown="startResize"
                />
            </aside>

            <main class="zone-center">
                <NuxtPage />
            </main>

            <aside class="zone-right" v-if="!isHome">
                <div id="right-sidebar-toc"></div>
            </aside>
        </div>

        <!-- Mobile Drawer -->
        <div
            v-if="!isHome && isMobileDrawerOpen"
            class="drawer-backdrop"
            @click="isMobileDrawerOpen = false"
        >
            <aside class="mobile-drawer" @click.stop>
                <div class="drawer-header">
                    <span>Index</span>
                    <button
                        type="button"
                        class="drawer-close"
                        aria-label="Close index"
                        @click="isMobileDrawerOpen = false"
                    >
                        <Icon name="ic:outline-close" />
                    </button>
                </div>
                <SideBar @navigate="isMobileDrawerOpen = false" />
            </aside>
        </div>
    </div>
</template>

<script setup lang="ts">
const route = useRoute();
const isHome = computed(() => route.path === "/");

const MIN_WIDTH = 180;
const MAX_WIDTH = 440;
const DEFAULT_WIDTH = 220;

const sidebarWidth = ref(DEFAULT_WIDTH);
const isDesktopSidebarOpen = ref(true);
const isMobileDrawerOpen = ref(false);
const isMobile = ref(false);

const isIndexOpen = computed(() =>
    isMobile.value ? isMobileDrawerOpen.value : isDesktopSidebarOpen.value
);

function updateViewport() {
    isMobile.value = window.innerWidth <= 768;
    if (!isMobile.value) {
        isMobileDrawerOpen.value = false;
    }
}

function toggleIndex() {
    if (isMobile.value) {
        isMobileDrawerOpen.value = !isMobileDrawerOpen.value;
    } else {
        isDesktopSidebarOpen.value = !isDesktopSidebarOpen.value;
        try {
            localStorage.setItem("blogs:sidebar-open", String(isDesktopSidebarOpen.value));
        } catch {}
    }
}

function startResize(e: MouseEvent) {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = sidebarWidth.value;

    document.body.style.userSelect = "none";
    document.body.style.cursor = "col-resize";

    function onMove(ev: MouseEvent) {
        const next = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, startWidth + (ev.clientX - startX)));
        sidebarWidth.value = next;
    }

    function onUp() {
        document.body.style.userSelect = "";
        document.body.style.cursor = "";
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        try {
            localStorage.setItem("blogs:sidebar-width", String(sidebarWidth.value));
        } catch {}
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
}

watch(
    () => route.path,
    () => {
        isMobileDrawerOpen.value = false;
    }
);

onMounted(() => {
    updateViewport();
    window.addEventListener("resize", updateViewport);
    try {
        const savedWidth = Number(localStorage.getItem("blogs:sidebar-width"));
        if (savedWidth >= MIN_WIDTH && savedWidth <= MAX_WIDTH) {
            sidebarWidth.value = savedWidth;
        }
        const savedOpen = localStorage.getItem("blogs:sidebar-open");
        if (savedOpen === "false") {
            isDesktopSidebarOpen.value = false;
        }
    } catch {}
});

onBeforeUnmount(() => {
    window.removeEventListener("resize", updateViewport);
});
</script>

<style scoped>
.app-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background-color: var(--color-background);
}

.top-bar {
    position: sticky;
    top: 0;
    z-index: 100;
    height: var(--header-height);
    background-color: var(--color-background);
}

.page-layout {
    flex: 1;
    display: grid;
    grid-template-columns: var(--active-sidebar-width, 220px) minmax(0, 1fr) var(--toc-width);
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
}

.page-layout.sidebar-closed {
    grid-template-columns: minmax(0, 1fr) var(--toc-width);
}

.page-layout.is-home {
    grid-template-columns: minmax(0, 1fr);
    max-width: 1040px;
}

.zone-left,
.zone-right {
    position: relative;
}

.zone-left > :first-child,
.zone-right > :first-child {
    position: sticky;
    top: var(--header-height);
    height: calc(100vh - var(--header-height));
    overflow-y: auto;
}

.resize-handle {
    position: absolute;
    top: 0;
    right: -4px;
    bottom: 0;
    width: 8px;
    cursor: col-resize;
    z-index: 20;
}

.resize-handle:hover {
    background-color: var(--color-outline-variant);
    opacity: 0.6;
}

#right-sidebar-toc {
    padding: var(--padding-lg) var(--padding-md);
}

.zone-center {
    padding: 0 var(--padding-lg);
    min-width: 0;
}

/* Mobile drawer */
.drawer-backdrop {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.4);
    z-index: 200;
    display: flex;
}

.mobile-drawer {
    width: min(300px, 82vw);
    height: 100%;
    background-color: var(--color-background);
    overflow-y: auto;
    display: flex;
    flex-direction: column;
}

.drawer-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--color-primary);
}

.drawer-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: var(--border-radius-sm);
    color: var(--color-on-surface-variant);
    font-size: 1.2rem;
}

.drawer-close:hover {
    background-color: var(--color-surface);
    color: var(--color-primary);
}

@media (max-width: 1100px) {
    .page-layout {
        grid-template-columns: var(--active-sidebar-width, 220px) minmax(0, 1fr);
    }

    .page-layout.sidebar-closed {
        grid-template-columns: minmax(0, 1fr);
    }

    .zone-right {
        display: none;
    }
}

@media (max-width: 768px) {
    .page-layout,
    .page-layout.sidebar-closed {
        grid-template-columns: minmax(0, 1fr);
    }

    .zone-left {
        display: none;
    }

    .zone-center {
        padding: 0 var(--padding-md);
    }
}
</style>
