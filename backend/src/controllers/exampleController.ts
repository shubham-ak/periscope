import { Request, Response } from 'express';
import * as service from '../services/exampleService';

export async function getAllItems(_req: Request, res: Response) {
  const items = await service.getAll();
  res.json(items);
}

export async function getItemById(req: Request, res: Response) {
  const id = Number(req.params.id);
  const item = await service.getById(id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
}

export async function createItem(req: Request, res: Response) {
  const dto = req.body;
  try {
    const created = await service.create(dto);
    res.status(201).json(created);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
}
