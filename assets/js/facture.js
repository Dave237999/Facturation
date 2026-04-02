const catalogue = [
  { name: "Pomme", price: 250 },
  { name: "Banane", price: 50 },
  { name: "Fraise", price: 100 },
  { name: "Orange", price: 50 },
];

// Affichage des fruits au chargement
const fruitContainer = document.getElementById("fruit-list");
catalogue.forEach((fruit, i) => {
  fruitContainer.innerHTML += `
            <div class="fruit-item">
                <strong>${fruit.name}</strong><br>${fruit.price} XAF/u<br>
                <input type="number" min="0" value="0" id="qte-${i}" style="margin-top:5px; text-align:center">
            </div>
        `;
});

function genererFacture() {
  const name = document.getElementById("cust-name").value;
  const email = document.getElementById("cust-email").value;
  const tel = document.getElementById("cust-tel").value;

  if (!name || !email) return alert("Veuillez remplir les infos client !");

  let totalGeneral = 0;
  let tableRows = "";

  catalogue.forEach((fruit, i) => {
    const qte = parseInt(document.getElementById(`qte-${i}`).value);
    if (qte > 0) {
      const st = fruit.price * qte;
      totalGeneral += st;
      tableRows += `<tr>
                    <td>${fruit.name}</td>
                    <td>${fruit.price.toFixed(2)} XAF</td>
                    <td>${qte}</td>
                    <td>${st.toFixed(2)} XAF</td>
                </tr>`;
    }
  });

  // Remplissage des données
  document.getElementById("res-name").innerText = name;
  document.getElementById("res-email").innerText = email;
  document.getElementById("res-tel").innerText = tel;
  document.getElementById("res-date").innerText =
    new Date().toLocaleDateString();
  document.getElementById("invoice-body").innerHTML = tableRows;
  document.getElementById("res-total").innerText =
    totalGeneral.toFixed(2) + " XAF";

  // Affichage
  document.getElementById("invoice-result").style.display = "block";
  document.getElementById("setup").style.display = "none";
}

const buttonRecipe = document
  .querySelector("#recipe")
  .addEventListener("click", genererFacture);
