import prisma from '../prisma/client';

export type Item = {
    id: number;
    name: string;
    createdAt: string;
};

export async function findAll(): Promise<Item[]> {
    const items = await prisma.item.findMany();
    return items.map((i: any) => ({ id: i.id, name: i.name, createdAt: i.createdAt.toISOString() }));
}

export async function findById(id: number): Promise<Item | null> {
    const i = await prisma.item.findUnique({ where: { id } });
    return i ? { id: i.id, name: i.name, createdAt: i.createdAt.toISOString() } : null;
}

export async function create(data: { name: string }): Promise<Item> {
    const created = await prisma.item.create({ data: { name: data.name } });
    return { id: created.id, name: created.name, createdAt: created.createdAt.toISOString() };
}

export async function clear() {
    await prisma.item.deleteMany();
}
