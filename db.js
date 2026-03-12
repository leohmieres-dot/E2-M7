require('dotenv').config(); 
const { Pool } = require('pg');

const config = {
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
};

const pool = new Pool(config);

const verificarConexion = async () => {
  try {
    const client = await pool.connect();
    
    console.log("✅ ¡CONECTADO EXITOSAMENTE a PostgreSQL!");
    
    const res = await client.query('SELECT NOW()');
    console.log("Hora del servidor:", res.rows[0].now);

    client.release();
    
  } catch (err) {
    console.error("❌ Error al conectar a la base de datos:");
    console.error(`Intento de conexión con usuario: ${config.user}`);
    console.error(err.message);
  }
};

module.exports = pool;

verificarConexion();