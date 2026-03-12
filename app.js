const pool = require('./db'); 

const obtenerUsuarios = async () => {
  try {
    const resultado = await pool.query('SELECT * FROM usuarios');
    console.log("--- Lista de todos los usuarios ---");
    console.table(resultado.rows); 
  } catch (error) {
    console.error("Error al obtener usuarios:", error.message);
  }
};

const obtenerUsuarioPorEmail = async (email) => {
  try {
    const consulta = 'SELECT * FROM usuarios WHERE email = $1';
    const valores = [email];

    const resultado = await pool.query(consulta, valores);

    if (resultado.rows.length > 0) {
      console.log(`\n✅ Usuario encontrado (${email}):`);
      console.log(resultado.rows[0]);
    } else {
      console.log(`\n⚠️ No se encontró ningún usuario con el email: ${email}`);
    }
  } catch (error) {
    console.error("Error en la búsqueda por email:", error.message);
  }
};

const ejecutarApp = async () => {
  await obtenerUsuarios();
  
  await obtenerUsuarioPorEmail('ana.garcia@example.com');
  
  await obtenerUsuarioPorEmail('inexistente@correo.com');

  await pool.end();
};

ejecutarApp();