import express from 'express';
import cors from 'cors';

import {
    getAllPembicara,
    createPembicara,
    getPembicaraById,
    updatePembicaraById,
    deletePembicaraById
} from '../controllers/pembicaraController.js';

const router = express.Router();

// CORS for this router only
router.use(
    cors({
        origin: ["https://be-lctq.vercel.app", "http://localhost:5173"],
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);

router.get('/', getAllPembicara);
router.post('/', createPembicara);


router.get('/:id', getPembicaraById);
router.put('/:id', updatePembicaraById);
router.delete('/:id', deletePembicaraById);

export default router;