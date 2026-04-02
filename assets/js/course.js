const calculerFacture = (montant) => {
  let remise = 0;
  let reduction = 0;
  let montantFinal = 0;
  if (montant < 0) {
    console.log("Veuillez renseigner un montant valide");
  } else {
    if (montant > 0 && montant < 10000) {
      console.log("Vous aurez une remise si vous effectuer plus d'achat :)");
    } else if (montant >= 10000 && montant <= 50000) {
      console.log("felicitations, vous beneficiez d'une remise de 5%");
      reduction = "5%";
      remise = montant * 0.05;
    } else if (montant > 50000) {
      console.log("felicitations, vous beneficiez d'une remise de 10%");
      reduction = "10%";
      remise = montant * 0.1;
    } else {
      console.log("Veuillez renseigner un montant valide");
    }

    montantFinal = montant - remise;

    console.log(`=========== FACTURE ===========

Montant: ${montant}
Reduction: ${reduction}
Montant de la reduction: ${remise}

*******************************
Montant total a payer: ${montantFinal}`);
  }

  return montantFinal;
};

calculerFacture(75000);
