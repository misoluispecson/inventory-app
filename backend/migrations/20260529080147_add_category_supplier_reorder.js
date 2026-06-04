/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.alterTable('products', function(table){
    table.string('category', 100).defaultTo('Uncategorized');
    table.string('supplier', 255).nullable();
    table.integer('reorder_level').defaultTo(10);
    table.boolean('is_active').defaultTo(true);
  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.alterTable('products', function(table){
    table.dropColumn('category');
    table.dropColumn('supplier');
    table.dropColumn('reorder_level');
    table.dropColumn('is_active');
  })    
};
