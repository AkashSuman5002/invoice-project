import { db } from "./database";

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS test (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT
    )
  `);

  db.run(`INSERT INTO test (name) VALUES (?)`, ["SQLite Working"]);

  db.each(`SELECT * FROM test`, (err, row) => {
    if (err) {
      console.error(err);
    } else {
      console.log("DB Row:", row);
    }
  });
});
