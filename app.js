import express from "express";
import cors from "cors";
import * as adatbazis from "./db.js";
import bcrypt from "bcrypt";
import path from "path";
import { fileURLToPath } from "url";

const __fajlnev = fileURLToPath(import.meta.url);
const __konyvtar = path.dirname(__fajlnev);

const PORT = 3000;
const alkalmazas = express();

alkalmazas.use(express.json());
alkalmazas.use(cors());
alkalmazas.use(express.static(path.join(__konyvtar, "public")));

alkalmazas.get("/users", (keres, valasz) => {
  const felhasznalok = adatbazis.getAllUsers();
  valasz.json(felhasznalok);
});

alkalmazas.post("/register", async (keres, valasz) => {
  const { email, password } = keres.body; 
  if (!email || !password)
    return valasz.status(400).json({ message: "Email és jelszó kötelező" });

  if (!email.includes('@')){
    return valasz.status(400).json( { message: "Az emailnek tartalmaznia kell '@'-ot!"})
  }

  const letezo = adatbazis.getUserByEmail(email);
  if (letezo)
    return valasz.status(409).json({ message: "Email már létezik" });

  const hasheltJelszo = await bcrypt.hash(password, 10);
  const mentett = adatbazis.saveUser(email, hasheltJelszo);
  const felhasznalo = adatbazis.getUserById(mentett.lastInsertRowid);

  valasz.status(201).json({ message: "Sikeres regisztráció", felhasznalo });
});

alkalmazas.post("/login", async (keres, valasz) => {
  const { email, password } = keres.body; 
  if (!email || !password)
    return valasz.status(400).json({ message: "Email és jelszó kötelező" });

  const felhasznalo = adatbazis.getUserByEmail(email);
  if (!felhasznalo)
    return valasz.status(401).json({ message: "Hibás belépési adatok" });

  const helyes = await bcrypt.compare(password, felhasznalo.password);
  if (!helyes)
    return valasz.status(401).json({ message: "Hibás belépési adatok" });

   if (!email.includes('@')){
    return valasz.status(400).json( { message: "Az emailnek tartalmaznia kell '@'-ot!"})
  }

  valasz.json({
    message: "Sikeres bejelentkezés",
    felhasznalo: { id: felhasznalo.id, email: felhasznalo.email },
  });
});

alkalmazas.listen(PORT, () => {
  console.log(`Szerver fut: http://localhost:${PORT}`);
});

alkalmazas.get("/", (keres, valasz) => {
  valasz.sendFile(path.join(__konyvtar, "public", "login.html"));
});
