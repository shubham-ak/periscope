import * as repo from '../repositories/exampleRepository';

export async function getAll() {
  return repo.findAll();
}

export async function getById(id: number) {
  return repo.findById(id);
}

export async function create(dto: { name?: string }) {
  if (!dto || !dto.name) throw new Error('`name` is required');
  const item = await repo.create({ name: dto.name });
  return item;
}
