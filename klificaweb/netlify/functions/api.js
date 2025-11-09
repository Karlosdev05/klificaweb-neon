const { neon } = require('@neondatabase/serverless');

// Configuración CORS
const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'
};

exports.handler = async (event, context) => {
  // Manejar preflight CORS
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  try {
    const sql = neon(process.env.DATABASE_URL);
    const path = event.path.replace('/api/', '');
    
    console.log(`Processing: ${event.httpMethod} ${event.path}`);

    // HEALTH CHECK
    if (path === 'health' && event.httpMethod === 'GET') {
      try {
        await sql`SELECT 1 as test`;
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            status: 'OK',
            database: 'Connected',
            timestamp: new Date().toISOString()
          })
        };
      } catch (dbError) {
        return {
          statusCode: 500,
          headers,
          body: JSON.stringify({
            status: 'Error',
            database: 'Disconnected',
            error: dbError.message
          })
        };
      }
    }

    // LICENSES
    if (path === 'licenses' && event.httpMethod === 'GET') {
      const result = await sql`SELECT * FROM licenses LIMIT 1`;
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(result[0] || {})
      };
    }

    // BOLETINES - GET
    if (path === 'boletines' && event.httpMethod === 'GET') {
      const { studentName, section, lapso } = event.queryStringParameters || {};
      
      let query = sql`SELECT * FROM boletines WHERE 1=1`;
      if (studentName) query = sql`${query} AND studentName = ${studentName}`;
      if (section) query = sql`${query} AND section = ${section}`;
      if (lapso) query = sql`${query} AND lapso = ${lapso}`;
      query = sql`${query} ORDER BY createdAt DESC`;
      
      const result = await query;
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(result)
      };
    }

    // BOLETINES - POST
    if (path === 'boletines' && event.httpMethod === 'POST') {
      const body = JSON.parse(event.body);
      const { section, studentName, lapso, average, ci, listNumber, observations } = body;
      
      // Verificar si ya existe
      const existing = await sql`
        SELECT id FROM boletines 
        WHERE studentName = ${studentName} AND section = ${section} AND lapso = ${lapso}
      `;
      
      let result;
      if (existing.length > 0) {
        // Actualizar
        result = await sql`
          UPDATE boletines 
          SET average = ${average}, ci = ${ci}, listNumber = ${listNumber}, 
              observations = ${observations}, updatedAt = CURRENT_TIMESTAMP 
          WHERE studentName = ${studentName} AND section = ${section} AND lapso = ${lapso}
          RETURNING id
        `;
      } else {
        // Insertar nuevo
        result = await sql`
          INSERT INTO boletines (section, studentName, lapso, average, ci, listNumber, observations) 
          VALUES (${section}, ${studentName}, ${lapso}, ${average}, ${ci}, ${listNumber}, ${observations})
          RETURNING id
        `;
      }
      
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ 
          success: true, 
          id: existing.length > 0 ? existing[0].id : result[0].id 
        })
      };
    }

    // SAVED-BOLETINES - GET
    if (path === 'saved-boletines' && event.httpMethod === 'GET') {
      const { studentName, section, lapso } = event.queryStringParameters || {};
      
      let query = sql`SELECT * FROM saved_boletines WHERE 1=1`;
      if (studentName) query = sql`${query} AND studentName = ${studentName}`;
      if (section) query = sql`${query} AND section = ${section}`;
      if (lapso) query = sql`${query} AND lapso = ${lapso}`;
      query = sql`${query} ORDER BY subjectName`;
      
      const result = await query;
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(result)
      };
    }

    // SAVED-BOLETINES - POST
    if (path === 'saved-boletines' && event.httpMethod === 'POST') {
      const body = JSON.parse(event.body);
      const { section, studentName, lapso, subjectName, lap1, lap2, lap3, definitive } = body;
      
      // Verificar si ya existe
      const existing = await sql`
        SELECT id FROM saved_boletines 
        WHERE studentName = ${studentName} AND section = ${section} 
        AND lapso = ${lapso} AND subjectName = ${subjectName}
      `;
      
      let result;
      if (existing.length > 0) {
        // Actualizar
        result = await sql`
          UPDATE saved_boletines 
          SET lap1 = ${lap1}, lap2 = ${lap2}, lap3 = ${lap3}, 
              definitive = ${definitive}, updatedAt = CURRENT_TIMESTAMP 
          WHERE studentName = ${studentName} AND section = ${section} 
          AND lapso = ${lapso} AND subjectName = ${subjectName}
          RETURNING id
        `;
      } else {
        // Insertar nuevo
        result = await sql`
          INSERT INTO saved_boletines 
          (section, studentName, lapso, subjectName, lap1, lap2, lap3, definitive) 
          VALUES (${section}, ${studentName}, ${lapso}, ${subjectName}, ${lap1}, ${lap2}, ${lap3}, ${definitive})
          RETURNING id
        `;
      }
      
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ 
          success: true, 
          id: existing.length > 0 ? existing[0].id : result[0].id 
        })
      };
    }

    // BOLETINES POR SECCIÓN
    if (path.startsWith('boletines/seccion/') && event.httpMethod === 'GET') {
      const pathParts = path.split('/');
      const section = pathParts[2];
      const lapso = pathParts[4];
      
      const result = await sql`
        SELECT b.*, 
               json_agg(
                 json_build_object(
                   'subjectName', sb.subjectName,
                   'lap1', sb.lap1,
                   'lap2', sb.lap2,
                   'lap3', sb.lap3,
                   'definitive', sb.definitive
                 )
               ) as materias
        FROM boletines b
        LEFT JOIN saved_boletines sb ON b.studentName = sb.studentName 
          AND b.section = sb.section AND b.lapso = sb.lapso
        WHERE b.section = ${section} AND b.lapso = ${lapso}
        GROUP BY b.id
        ORDER BY b.average DESC
      `;
      
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(result)
      };
    }

    // Ruta no encontrada
    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ error: 'Ruta no encontrada' })
    };

  } catch (error) {
    console.error('Error en la función:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ 
        error: 'Error interno del servidor',
        message: error.message 
      })
    };
  }
};