export async function up(knex) {
  await knex.schema.createTable('Reviews', (table) => {
    table.bigInteger('requests_id').unsigned().primary()
      .references('id').inTable('reviews_requests').onDelete('CASCADE');

    table.bigInteger('professional_user_id').unsigned().notNullable()
      .references('id').inTable('users');

    table.bigInteger('reviewer_user_id').unsigned().notNullable()
      .references('id').inTable('users');

    table.integer('rating').notNullable().checkBetween([0, 5]);
    table.text('comment');
    table.text('coment_response');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
}

export async function down(knex) {
  await knex.schema.dropTable('Reviews');
}
