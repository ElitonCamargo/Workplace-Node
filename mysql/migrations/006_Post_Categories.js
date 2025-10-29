export async function up(knex) {
  await knex.schema.createTable('post_categories', (table) => {
    table.bigInteger('post_id').unsigned().notNullable()
      .references('id').inTable('posts').onDelete('CASCADE');

    table.integer('category_id').unsigned().notNullable()
      .references('id').inTable('categories').onDelete('CASCADE');

    table.primary(['post_id', 'category_id']);
  });
}

export async function down(knex) {
  await knex.schema.dropTable('post_categories');
}
