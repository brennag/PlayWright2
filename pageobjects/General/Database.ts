import * as sql from 'mssql';
import * as testdata from '../../testdata/data.json';

// Define the configuration interface for type safety
interface DBConfig {
  server: string;
  database: string;
  user: string;
  password: string;
  options: {
    encrypt: boolean;
    trustServerCertificate: boolean;
  };
}

// Define the database configuration using testdata
const config: DBConfig = {
  server: testdata.DBServername,
  database: testdata.DBname,
  user: testdata.DBusername,
  password: testdata.DBpassword,
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
};

// Declare a variable to hold the connection pool
let pool: sql.ConnectionPool | null = null;

// Function to connect to the database
export async function connectDB(): Promise<void> {
  pool = await sql.connect(config);
  console.log('Database connected successfully.');
}

// Function to disconnect from the database
export async function disconnectDB(): Promise<void> {
  if (pool) {
    await pool.close();
    pool = null;
    console.log('Database disconnected successfully.');
  } else {
    console.warn('No active database connection to close.');
  }
}

// Function to run a query and return the result as an array of rows
export async function runQuery(query: string) {
  if (!pool) {
    throw new Error('Database connection is not established. Call connectDB() first.');
  }
  const result = await pool.request().query(query);
  return result.recordset;
}