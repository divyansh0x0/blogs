export type FileNode = {
    type: "file";
    slug: string;
    name: string;
    path: string;
};

export type DirectoryNode = {
    type: "directory";
    slug: string;
    name: string;
    children: Record<string, TreeNode>;
};

export type TreeNode = FileNode | DirectoryNode;

export const FOLDER_DISPLAY_NAMES: Record<string, string> = {
    "architectural-patterns": "Architectural Patterns",
    "arch": "Arch",
    "components": "Components",
    "computer-system": "Computer System",
    "cs": "CS",
    "dsa": "DSA",
    "ecs": "ECS",
    "frontend": "Frontend",
    "git": "Git",
    "javascript": "JavaScript",
    "linux": "Linux",
    "mathematics": "Mathematics",
    "ml": "ML",
    "mvp": "MVP",
    "mvvm": "MVVM",
    "nuxt": "Nuxt",
    "python": "Python",
    "robotics": "Robotics",
    "ros2": "ROS2",
    "sorting-algorithms": "Sorting Algorithms",
    "visitor-pattern": "Visitor Pattern",
};

export const FILE_DISPLAY_NAMES: Record<string, string> = {
    "/architectural-patterns/cpu-virtualization": "CPU Virtualization",
    "/architectural-patterns/ecs/components/animation": "Animation",
    "/architectural-patterns/ecs/sparseset": "Sparse Set",
    "/architectural-patterns/mvp/introduction": "Introduction to MVP",
    "/architectural-patterns/mvvm/introduction": "Introduction to MVVM",
    "/architectural-patterns/visitor-pattern/double-dispatch": "Double Dispatch",
    "/architectural-patterns/visitor-pattern/visitor": "The Visitor Pattern",
    "/computer-system/memory-padding": "Memory Padding",
    "/computer-system/processes-and-threads": "Processes and Threads",
    "/cs/javascript/the-js-interpreter": "The JS Interpreter",
    "/cs/language-fundamentals": "Language Fundamentals",
    "/cs/python/history-of-python": "History of Python",
    "/cs/python/python-fundamentals": "Python Fundamentals",
    "/cs/python/string-formatting": "String Formatting in Python",
    "/cs/software-development": "Software Development",
    "/dsa/algorithm-analysis": "Algorithm Analysis",
    "/dsa/dynamic-programming": "Dynamic Programming",
    "/dsa/longest-palindrome-substring": "Longest Palindrome Substring",
    "/dsa/sorting-algorithms/insertion-sort": "Insertion Sort",
    "/frontend/nuxt/latex": "LaTeX in Nuxt Markdown",
    "/git/branches": "Git on the Server",
    "/git/commit-guidelines": "Commit Guidelines",
    "/git/git-commands": "Git Commands",
    "/git/history-of-git": "History of Git",
    "/git/history-of-vcs": "History of VCS",
    "/git/undoing-things": "Undoing Things in Git",
    "/git/viewing-history-of-commits": "Viewing Commit History",
    "/git/workflows": "Git Workflows",
    "/git/working-of-git": "Working of Git",
    "/linux/arch/the-pacman": "About pacman",
    "/mathematics/formula-list": "Formula List for ODEs",
    "/mathematics/higher-order-linear-differential-equations": "Higher Order Linear ODEs",
    "/mathematics/laplace-transform": "Laplace Transform",
    "/mathematics/ordinary-differential-equations": "Ordinary Differential Equations",
    "/ml/basics": "ML Basics",
    "/robotics/basics": "Basics of Robotics",
    "/robotics/electronics": "Basics of Electronics",
    "/ros2/fundamentals-of-ros2": "Fundamentals of ROS2",
};

export function getFolderDisplayName(slug: string): string {
    return FOLDER_DISPLAY_NAMES[slug] ?? slug;
}

export function getSortedChildren(node: DirectoryNode): TreeNode[] {
    return Object.values(node.children).sort((a, b) => {
        if (a.type !== b.type) {
            return a.type === "directory" ? -1 : 1;
        }
        return a.name.localeCompare(b.name);
    });
}

export function countFiles(node: TreeNode): number {
    if (node.type === "file") {
        return 1;
    }
    return Object.values(node.children).reduce((sum, child) => sum + countFiles(child), 0);
}

export function getFirstFilePath(node: TreeNode): string | null {
    if (node.type === "file") {
        return node.path;
    }
    for (const child of getSortedChildren(node)) {
        const found = getFirstFilePath(child);
        if (found) return found;
    }
    return null;
}

export function buildFileTree(files: [string, string][]): DirectoryNode {
    const root: DirectoryNode = {
        type: "directory",
        slug: "",
        name: "",
        children: {},
    };

    for (const [path, title] of files) {
        const parts = path.split("/").filter(Boolean);
        if (parts.length === 0) continue;

        let current = root;

        for (let index = 0; index < parts.length; index++) {
            const part = parts[index]!;
            const isFile = index === parts.length - 1;

            if (!current.children[part]) {
                current.children[part] = isFile
                    ? {
                          type: "file",
                          slug: part,
                          name: FILE_DISPLAY_NAMES[path] ?? (title || part),
                          path,
                      }
                    : {
                          type: "directory",
                          slug: part,
                          name: getFolderDisplayName(part),
                          children: {},
                      };
            }

            if (!isFile) {
                current = current.children[part] as DirectoryNode;
            }
        }
    }

    return root;
}
