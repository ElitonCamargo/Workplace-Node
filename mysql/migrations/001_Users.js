export async function up(knex){
  await knex.schema.createTable('users', (table) => {
    table.bigIncrements('id').primary();
    table.string('name', 150).notNullable();
    table.string('email', 150).unique();
    table.string('whatsapp', 40);
    table.json('more_contacts');
    table.string('password_hash', 255);
    table.timestamps(true, true); // created_at e updated_at
  });
}

export async function down(knex) {
  await knex.schema.dropTable('users');
}
