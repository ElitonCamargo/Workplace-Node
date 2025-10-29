export async function up(knex) {
  await knex.schema.createTable('reviews_requests', (table) => {
    table.bigIncrements('id').primary();

    table.bigInteger('professional_id').unsigned().notNullable()
      .references('id').inTable('professional_profiles').onDelete('CASCADE');

    table.bigInteger('reviewer_user_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');

    table.string('token', 64).unique().notNullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
}

export async function down(knex) {
  await knex.schema.dropTable('reviews_requests');
}
