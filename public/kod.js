const belepesDoboz = document.getElementById("belepes-doboz");
const regisztracioDoboz = document.getElementById("regisztracio-doboz");

const belepesGomb = document.getElementById("belepes-gomb");
const regisztracioGomb = document.getElementById("regisztracio-gomb");

const belepesUzenet = document.getElementById("belepes-uzenet");
const regisztracioUzenet = document.getElementById("regisztracio-uzenet");

document.getElementById("mutat-regisztracio").addEventListener("click", () => {
  belepesDoboz.style.display = "none";
  regisztracioDoboz.style.display = "block";
});

document.getElementById("mutat-belepes").addEventListener("click", () => {
  regisztracioDoboz.style.display = "none";
  belepesDoboz.style.display = "block";
});

regisztracioGomb.addEventListener("click", async () => {
  const email = document.getElementById("regisztracio-email").value.trim();
  const jelszo = document.getElementById("regisztracio-jelszo").value.trim();
  const jelszo2 = document.getElementById("regisztracio-jelszo2").value.trim();

  if (!email || !jelszo || !jelszo2) {
    regisztracioUzenet.innerHTML =
      "<p style='color:red;'>Töltsél ki minden mezőt mert különben nem leszünk jóba!</p>";
    return;
  }
  if (jelszo !== jelszo2) {
    regisztracioUzenet.innerHTML =
      "<p style='color:red;'>A két jelszó nem igazán akar megegyezni!</p>";
    return;
  }

  try {
    const valasz = await fetch("/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password: jelszo }),
    });

    const adat = await valasz.json();
    if (!valasz.ok) {
      regisztracioUzenet.innerHTML = `<p style='color:red;'>${adat.message}</p>`;
      return;
    }

    regisztracioUzenet.innerHTML =
      "<p style='color:green;'>Sikeres regisztráció!</p>";
    setTimeout(() => {
      regisztracioDoboz.style.display = "none";
      belepesDoboz.style.display = "block";
    }, 1000);
  } catch (err) {
    regisztracioUzenet.innerHTML = "<p style='color:red;'>Hiba a szerverrel</p>";
  }
});

belepesGomb.addEventListener("click", async () => {
  const email = document.getElementById("belepes-email").value.trim();
  const jelszo = document.getElementById("belepes-jelszo").value.trim();

  if (!email || !jelszo) {
    belepesUzenet.innerHTML = "<p style='color:red;'>Tölts ki minden mezőt!</p>";
    return;
  }

  try {
    const valasz = await fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password: jelszo }),
    });

    const adat = await valasz.json();
    if (!valasz.ok) {
      belepesUzenet.innerHTML = `<p style='color:red;'>${adat.message}</p>`;
      return;
    }

    const modal = document.getElementById("siker-modal");
    modal.style.display = "block";

    document.getElementById("zar-modal").onclick = () => {
      modal.style.display = "none";
    };
    window.onclick = (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    };
  } catch (err) {
    belepesUzenet.innerHTML = "<p style='color:red;'>Hiba van a szerverrel!</p>";
  }
});
