const pool = require('./db');

const initDb = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS songs (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        artist VARCHAR(255) NOT NULL
      )
    `);
    console.log('Table songs prête.');
  } catch (error) {
    console.error(error.message);
  } finally {
    await pool.end();
  }
};

initDb();