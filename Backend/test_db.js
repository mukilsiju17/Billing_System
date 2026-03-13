import connection from "./Connections/DbConnection.js";
async function test() {
  const [rows] = await connection.query("SELECT * FROM shops");
  console.log("Shops:", rows);
  process.exit(0);
}
test();
