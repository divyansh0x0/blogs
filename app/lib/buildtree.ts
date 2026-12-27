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

export function getFileNameFromStem(stem: string): string {
    const parts = stem.split("/").filter(Boolean);
    return parts[parts.length - 1] ?? stem;
}

export function getSortedChildren(node: DirectoryNode): TreeNode[] {
    return Object.values(node.children).sort((a, b) => {
        if (a.type !== b.type) {
            return a.type === "directory" ? -1 : 1;
        }
        return a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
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

export function buildFileTree(files: { path: string; stem: string }[]): DirectoryNode {
    const root: DirectoryNode = {
        type: "directory",
        slug: "",
        name: "",
        children: {},
    };

    for (const { path, stem } of files) {
        const slugParts = path.split("/").filter(Boolean);
        const nameParts = stem.split("/").filter(Boolean);
        if (slugParts.length === 0 || nameParts.length === 0) continue;

        let current = root;

        for (let index = 0; index < slugParts.length; index++) {
            const slug = slugParts[index]!;
            const name = nameParts[index] ?? slug;
            const isFile = index === slugParts.length - 1;

            if (!current.children[slug]) {
                current.children[slug] = isFile
                    ? {
                          type: "file",
                          slug,
                          name,
                          path,
                      }
                    : {
                          type: "directory",
                          slug,
                          name,
                          children: {},
                      };
            }

            if (!isFile) {
                current = current.children[slug] as DirectoryNode;
            }
        }
    }

    return root;
}
