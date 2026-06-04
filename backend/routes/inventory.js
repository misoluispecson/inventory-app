const express = require('express');

module.exports = function(db) {
    const router = express.Router();
    
    // GET /api/inventory
    router.get('/', async (req, res) => {
        const items = await db('products').where({ is_active: true }).orderBy('name');
        res.json(items);
    });
    
    // GET /api/inventory/low-stock
    router.get('/low-stock', async (req, res) => {
        const lowStockItems = await db('products')
        .where('stock_qty', '<=', db.ref('reorder_level'))
        .andWhere({ is_active: true })
        .select('id', 'name', 'sku', 'stock_qty', 'reorder_level');
        res.json(lowStockItems);
    });
    
    // POST /api/inventory
    router.post('/', async (req, res) => {
        const [id] = await db('products').insert(req.body);
        res.status(201).json(await db('products').where({ id }).first());
    });
    
    // PATCH /api/inventory/:id/stock
    router.patch('/:id/stock', async (req, res) => {
        const {adjustment} = req.body;
        const op = adjustment > 0 ? 'increment' : 'decrement';
        await db('products').where({ id: req.params.id })[op]('stock_qty', Math.abs(adjustment));
        res.json(await db('products').where({ id: req.params.id }).first());
    });

    // DELETE /api/inventory/:id
    router.delete('/:id', async (req, res) => {
        await db('products').where({ id: req.params.id }).update({ is_active: false });
    });

    return router;
};