let operatoryDB66718 = ["+", "-", "*", "/"];
let operatoryAllDB66718 = [
  "**",
  "%",
  "&&",
  "||",
  "&",
  "|",
  "^",
  "<<",
  ">>",
  ">",
  "<",
];

function startKalkulatorDB66718() {
  document.getElementById("kalkulatorDB66718").style.display = "initial";
  document.getElementById("operatoryDB66718").style.display = "none";
  document.getElementById("memoryDB66718").style.display = "none";
  workingOperatorsDB66718();
  allOperatorsDB66718();
}

function doOperatorowDB66718() {
  document.getElementById("kalkulatorDB66718").style.display = "none";
  document.getElementById("operatoryDB66718").style.display = "initial";
  document.getElementById("memoryDB66718").style.display = "none";

  let selekt = document.getElementById("selectOperatorDB66718");
  let spanSelektZmiana = document.getElementById("usunSelectDB66718");
  spanSelektZmiana.appendChild(selekt);
}

function doKalkulatoraDB66718() {
  document.getElementById("kalkulatorDB66718").style.display = "initial";
  document.getElementById("operatoryDB66718").style.display = "none";
  document.getElementById("memoryDB66718").style.display = "none";

  let selekt = document.getElementById("selectOperatorDB66718");
  let spanSelektKalkulator = document.getElementById("kalkulatorSelectDB66718");
  spanSelektKalkulator.appendChild(selekt);
}

function doHistoriiDB66718() {
  document.getElementById("kalkulatorDB66718").style.display = "none";
  document.getElementById("operatoryDB66718").style.display = "none";
  document.getElementById("memoryDB66718").style.display = "initial";
}

function workingOperatorsDB66718() {
  let selectWorkingOperators = document.getElementById("selectOperatorDB66718");

  selectWorkingOperators.innerHTML = "";

  for (let operator of operatoryDB66718) {
    let option = document.createElement("option");
    option.value = operator;
    option.innerHTML = operator;
    selectWorkingOperators.appendChild(option);
  }
}

function allOperatorsDB66718() {
  let selectAddOperator = document.getElementById("selectAddOperatorDB66718");

  for (let operator of operatoryAllDB66718) {
    let option = document.createElement("option");
    option.value = operator;
    option.innerHTML = operator;
    selectAddOperator.appendChild(option);
  }
}

function dodajOperatorDB66718() {
  let selectWorkingOperators = document.getElementById("selectOperatorDB66718");
  let selectAddOperator = document.getElementById("selectAddOperatorDB66718");
  let option = selectAddOperator.options[selectAddOperator.selectedIndex];

  let exists = Array.from(selectWorkingOperators.options).some(
    (opt) => opt.value === option.value
  );

  if (!exists) {
    selectWorkingOperators.appendChild(option);
  }
}

function usunOperatorDB66718() {
  let selectWorkingOperators = document.getElementById("selectOperatorDB66718");
  let selectAddOperator = document.getElementById("selectAddOperatorDB66718");
  let option =
    selectWorkingOperators.options[selectWorkingOperators.selectedIndex];
  selectAddOperator.appendChild(option);
}

function wstawWierszDB66718(n1, op, n2, result) {
  let N1 = document.createElement("td");
  N1.innerHTML = n1;
  let OP = document.createElement("td");
  OP.innerHTML = op;
  let N2 = document.createElement("td");
  N2.innerHTML = n2;
  let equal = document.createElement("td");
  equal.innerHTML = "=";
  let RES = document.createElement("td");
  RES.innerHTML = result;
  let DELETE = document.createElement("td");
  DELETE.innerHTML = "delete";

  let wiersz = document.createElement("tr");
  wiersz.appendChild(N1);
  wiersz.appendChild(OP);
  wiersz.appendChild(N2);
  wiersz.appendChild(equal);
  wiersz.appendChild(RES);
  wiersz.appendChild(DELETE);

  let tablica = document.getElementById("memoryObliczeniaDB66718");
  tablica.appendChild(wiersz);

  DELETE.onclick = function () {
    this.parentElement.remove();
  };
}

function obliczDB66718() {
  let liczba1 = document.getElementById("liczba1DB66718").value;
  let liczba2 = document.getElementById("liczba2DB66718").value;
  let operator = document.getElementById("selectOperatorDB66718").value;

  let expression = liczba1 + operator + liczba2;

  let wynik;
  try {
    wynik = eval(expression);
  } catch (e) {
    wynik = null;
  }

  if (wynik !== null && wynik !== undefined && !isNaN(wynik)) {
    document.getElementById("wynikDB66718").value = wynik;
    document.getElementById("errorDB66718").innerHTML = "";
    wstawWierszDB66718(liczba1, operator, liczba2, wynik);
  } else {
    document.getElementById("errorDB66718").innerHTML =
      "złe dane lub zły operator";
    document.getElementById("wynikDB66718").value = "";
  }
}
