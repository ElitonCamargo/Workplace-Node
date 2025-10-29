export async function up(knex){
  await knex.schema.createTable('sessions', (table) => {
    table.bigIncrements('id').primary();
    table.bigInteger('user_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');
    table.string('token', 255);
    table.dateTime('validity');
    table.timestamps(true, true); // created_at e updated_at
  });   
};

export async function down(knex) {
  await knex.schema.dropTable('sessions');
};
