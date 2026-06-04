require('dotenv').config();
// Update with your config settings.

/**
* @type { Object.<string, import("knex").Knex.Config> }
*/
module.exports = {
  
  development: {
    client: 'mssql',
    connection: {
      server: process.env.DB_SERVER,
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      options: {
        encrypt: false, // Use encryption if required by your SQL Server configuration
        trustServerCertificate: true, // Set to true if you're using a self-signed certificate
        port: 1433 // Default SQL Server port
      }
    }
  },
  
  staging: {
    client: 'mssql',
    connection: {
      server: process.env.DB_SERVER,
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      options: {
        encrypt: false, // Use encryption if required by your SQL Server configuration
        trustServerCertificate: true, // Set to true if you're using a self-signed certificate
        port: 1433 // Default SQL Server port
      }
    }
  },
  
  production: {
    client: 'mssql',
    connection: {
      server: process.env.DB_SERVER,
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      options: {
        encrypt: false, // Use encryption if required by your SQL Server configuration
        trustServerCertificate: true, // Set to true if you're using a self-signed certificate
        port: 1433 // Default SQL Server port
      }
    }
  }
  
};
