export async function up(knex) {
  await knex.schema.createTable('comments_post', (table) => {
    table.bigIncrements('id').primary();

    table.bigInteger('post_id').unsigned().notNullable()
      .references('id').inTable('posts').onDelete('CASCADE');

    table.bigInteger('user_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');

    table.text('comment').notNullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
}

export async function down(knex) {
  await knex.schema.dropTable('comments_post');
}
