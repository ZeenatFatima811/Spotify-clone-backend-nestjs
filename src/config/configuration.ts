export default () => ({
  port: parseInt(process.env.PORT || '3000'),
  secret: process.env.SECRET,
  dbHost: process.env.DB_HOST,
  dbPort: parseInt(process.env.DB_PORT || '5432', 10),
  // username: process.env.USERNAME,
  username: 'postgres',
  password: process.env.PASSWORD,
  // username: process.env['USERNAME'] || 'postgres',
  // password: process.env['PASSWORD'],
  dbName: process.env.DB_NAME,
});
