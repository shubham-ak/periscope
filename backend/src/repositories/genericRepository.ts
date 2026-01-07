export class GenericRepository<T extends { id: number; createdAt: string }> {
  private items: T[] = [];
  private nextId = 1;

  findAll(): T[] {
    return this.items.slice();
  }

  findById(id: number): T | undefined {
    return this.items.find((i) => i.id === id);
  }

  create(data: Omit<T, 'id' | 'createdAt'>): T {
    const newItem = {
      ...(data as object),
      id: this.nextId++,
      createdAt: new Date().toISOString(),
    } as T;
    this.items.push(newItem);
    return newItem;
  }

  update(id: number, patch: Partial<T>): T | undefined {
    const item = this.findById(id);
    if (!item) return undefined;
    Object.assign(item, patch);
    return item;
  }

  delete(id: number): boolean {
    const idx = this.items.findIndex((i) => i.id === id);
    if (idx === -1) return false;
    this.items.splice(idx, 1);
    return true;
  }

  clear() {
    this.items = [];
    this.nextId = 1;
  }
}
