export async function up(knex) {
  await knex.schema.createTable('professional_profiles', (table) => {
    table.bigIncrements('id').primary();
    table.bigInteger('user_id').unsigned().notNullable().unique()
      .references('id').inTable('users').onDelete('CASCADE');

    table.string('avatar', 500);
    table.text('bio');
    table.decimal('rating_avg', 3, 2).defaultTo(0);
    table.integer('rating_count').defaultTo(0);
    table.string('city', 100);
    table.string('state', 100);
    table.json('location_coordinate');
    table.timestamps(true, true);
  });
}

export async function down(knex) {
  await knex.schema.dropTable('professional_profiles');
}
