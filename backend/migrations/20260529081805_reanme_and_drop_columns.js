/**
* @param { import("knex").Knex } knex
* @returns { Promise<void> }
*/
exports.up = function(knex) {
    return knex.schema.alterTable('products', function(table){
        table.renameColumn('category', 'stock_qty');
        table.dropColumn('supplier');
    })
};

/**
* @param { import("knex").Knex } knex
* @returns { Promise<void> }
*/
exports.down = function(knex) {
    return knex.schema.alterTable('products', function(table){
        table.renameColumn('stock_qty', 'category');
        table.string('supplier', 255).nullable();
    })
};
