/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('products').del()
  await knex('products').insert([
    {name: 'Wireless Mouse', sku: 'WM-001', quantity: 120, price: 25.99},
    {name: 'Mechanical KB', sku: 'KB-002', quantity: 845, price: 89.99},
    {name: 'HD Monitor', sku: 'HDM-003', quantity: 60, price: 199.99},
    {name: 'USB-C Hub', sku: 'USBC-004', quantity: 300, price: 49.99},
    {name: 'External SSD', sku: 'SSD-005', quantity: 150, price: 129.99}
  ]);
};
