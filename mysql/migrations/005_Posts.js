export async function up(knex) {
  await knex.schema.createTable('posts', (table) => {
    table.bigIncrements('id').primary();
    table.bigInteger('professional_id').unsigned().notNullable()
      .references('id').inTable('professional_profiles').onDelete('CASCADE');

    table.string('title', 250).notNullable();
    table.text('description');
    table.decimal('price_min', 10, 2);
    table.decimal('price_max', 10, 2);
    table.integer('like_count').defaultTo(0);
    table.json('images');
    table.boolean('is_active').defaultTo(true);
    table.timestamps(true, true);
  });
}

export async function down(knex) {
  await knex.schema.dropTable('posts');
}
