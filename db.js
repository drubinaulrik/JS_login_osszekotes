import Database from "better-sqlite3";

const db = new Database("./data/database.sqlite");

db.prepare(
  `
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT
  )
`
).run();

export const getAllUsers = () => {
  return db.prepare("SELECT id, email FROM users").all();
};

export const getUserById = (id) => {
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id);
};

export const saveUser = (email, password) =>
  db
    .prepare("INSERT INTO users (email, password) VALUES (?, ?)")
    .run(email, password);

export const updateUser = (id, email, password) =>
  db
    .prepare("UPDATE users SET email = ?, password = ? WHERE id = ?")
    .run(email, password, id);

export const deleteUser = (id) =>
  db.prepare("DELETE FROM users WHERE id = ?").run(id);

export const getUserByEmail = (email) => {
  return db.prepare("SELECT * FROM users WHERE email = ?").get(email);
};

export default db;