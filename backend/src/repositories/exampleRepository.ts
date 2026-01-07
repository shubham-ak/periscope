export type Item = {
    id: number;
    name: string;
    createdAt: string;
};

// Temporary in-memory stub for items. Prisma will be re-introduced later.
let items: Item[] = [];
let nextId = 1;

export async function findAll(): Promise<Item[]> {
    return items.slice();
}

export async function findById(id: number): Promise<Item | null> {
    const found = items.find((i) => i.id === id) || null;
    return found;
}

export async function create(data: { name: string }): Promise<Item> {
    const created: Item = { id: nextId++, name: data.name, createdAt: new Date().toISOString() };
    items.push(created);
    return created;
}

export async function clear() {
    items = [];
    nextId = 1;
}
