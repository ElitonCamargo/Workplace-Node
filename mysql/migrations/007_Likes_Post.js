export async function up(knex) {
  await knex.schema.createTable('likes_post', (table) => {
    table.bigInteger('post_id').unsigned().notNullable()
      .references('id').inTable('posts').onDelete('CASCADE');

    table.bigInteger('user_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');

    table.text('comment');
    table.enu('status', ['Pendente', 'Aceito', 'Denunciado']).defaultTo('Pendente');
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.primary(['post_id', 'user_id']);
  });
}

export async function down(knex) {
  await knex.schema.dropTable('likes_post');
}
