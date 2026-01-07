import { Router } from 'express';
import { getAllItems, getItemById, createItem } from '../controllers/exampleController';

const router = Router();

router.get('/', getAllItems);
router.get('/:id', getItemById);
router.post('/', createItem);

export default router;
