export async function up(knex) {
  await knex.schema.createTable('categories', (table) => {
    table.increments('id').primary();
    table.string('name', 100).notNullable().unique();
    table.integer('frequency');
  });
}

export async function down(knex) {
  await knex.schema.dropTable('categories');
}
