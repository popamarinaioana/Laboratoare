// SCHIMBARE STIL
function aplicaStilSalvat() {
    var linkStil = document.getElementById("stilPagina");
    var stilSalvat = localStorage.getItem("temaSite");
    if (linkStil && stilSalvat) {
        linkStil.setAttribute("href", stilSalvat);
    }
}

function schimbaStil() {
    var linkStil = document.getElementById("stilPagina");
    if (!linkStil) return;

    var stilCurent = linkStil.getAttribute("href");
    var stilNou;

    if (stilCurent === "css/stil1.css") {
        stilNou = "css/stil2.css";
    } else {
        stilNou = "css/stil1.css";
    }

    linkStil.setAttribute("href", stilNou);
    localStorage.setItem("temaSite", stilNou);
}

// SCHIMBARE FUNDAL
var fundalAlternat = false;

function schimbaFundalMain() {
    var sectiune = document.getElementById("main");
    if (!sectiune) return;

    if (fundalAlternat === false) {
        sectiune.style.backgroundColor = "#DDE3FD";
        fundalAlternat = true;
    } else {
        sectiune.style.backgroundColor = "#EBF7E3";
        fundalAlternat = false;
    }
}

// IMAGINI LA MOUSEOVER
function pregatesteImagini() {
    var imagini = document.getElementsByTagName("img");
    for (var i = 0; i < imagini.length; i++) {
        imagini[i].onmouseover = function () {
            this.style.filter = "grayscale(100%)";
        };
        imagini[i].onmouseout = function () {
            this.style.filter = "none";
        };
    }
}

// ADAUGARE PARAGRAFE INAINTE SI DUPA TABEL IN pagina2.html
var paragrafeAdaugate = false;

function adaugaParagrafeTabel() {
    if (paragrafeAdaugate === true) {
        return;
    }

    var tabel = document.getElementById("tabelOrar");
    if (!tabel) return;

    var parinte = tabel.parentNode;
    var pInainte = document.createElement("p");
    pInainte.textContent = "Paragraf adăugat cu JS înaintea tabelului – Popa Marina-Ioana";
    parinte.insertBefore(pInainte, tabel);

    var pDupa = document.createElement("p");
    pDupa.textContent = "Paragraf adăugat cu JS după tabel – Popa Marina-Ioana";
    parinte.insertBefore(pDupa, tabel.nextSibling);

    paragrafeAdaugate = true;
}

window.onload = function () {
    aplicaStilSalvat();
    pregatesteImagini();
};

// SECTIUNEA D
var CHEIE_DATE = "proiect_popa-marina";
var materiale = [];

function inregistrare() {
    var nume = document.getElementById("authNume").value.trim();
    var parola = document.getElementById("authParola").value.trim();
    var mesaj = document.getElementById("mesajAuth");

    if (nume === "" || parola === "") {
        mesaj.textContent = "Ne pare rău, trebuie să completezi și numele, și parola!";
        mesaj.style.color = "red";
        return;
    }

    var utilizator = { nume: nume, parola: parola };
    localStorage.setItem("utilizatorPAW", JSON.stringify(utilizator));
    mesaj.textContent = "Cont creat cu succes! Acum apasă pe Autentificare.";
    mesaj.style.color = "green";
}

function autentificare() {
    var nume = document.getElementById("authNume").value.trim();
    var parola = document.getElementById("authParola").value.trim();
    var mesaj = document.getElementById("mesajAuth");
    var salvat = localStorage.getItem("utilizatorPAW");

    if (!salvat) {
        mesaj.textContent = "Ne pare rău, nu există niciun utilizator înregistrat!";
        mesaj.style.color = "red";
        return;
    }

    var utilizator = JSON.parse(salvat);
    if (nume === utilizator.nume && parola === utilizator.parola) {
        document.getElementById("zonaAutentificare").style.display = "none";
        document.getElementById("zonaGestiune").style.display = "block";
        document.getElementById("mesajBunVenit").textContent = "Bine ai venit, " + nume + "!";
        incarcaDate();
    } else {
        mesaj.textContent = "Ne pare rău, numele sau parola nu sunt corecte!";
        mesaj.style.color = "red";
    }
}

function incarcaDate() {
    var dateSalvate = localStorage.getItem(CHEIE_DATE);
    if (dateSalvate) {
        materiale = JSON.parse(dateSalvate);
        afiseazaMateriale();
    } else {
        reincarcaDePeServer();
    }
}

function reincarcaDePeServer() {
    fetch("date/date.json")
        .then(function (raspuns) {
            return raspuns.json();
        })
        .then(function (date) {
            materiale = date;
            localStorage.setItem(CHEIE_DATE, JSON.stringify(materiale));
            afiseazaMateriale();
            var mesaj = document.getElementById("mesajApp");
            if (mesaj) {
                mesaj.textContent = "Datele au fost încărcate din date/date.json.";
                mesaj.style.color = "green";
            }
        });
}

function afiseazaMateriale() {
    var corp = document.getElementById("corpTabelMateriale");
    if (!corp) return;

    var textCautare = document.getElementById("cautareNume").value.trim().toLowerCase();
    var categorie = document.getElementById("filtruCategorie").value;
    var sortare = document.getElementById("sortareDupa").value;

    var lista = [];
    for (var i = 0; i < materiale.length; i++) {
        var m = materiale[i];
        var okNume = m.nume.toLowerCase().indexOf(textCautare) !== -1;
        var okCat = (categorie === "Toate" || m.categorie === categorie);
        if (okNume && okCat) {
            lista.push({ indexOriginal: i, cod: m.cod, nume: m.nume, categorie: m.categorie, pret: m.pret });
        }
    }

    if (sortare === "pretCresc") {
        lista.sort(function (a, b) { return a.pret - b.pret; });
    } else if (sortare === "pretDesc") {
        lista.sort(function (a, b) { return b.pret - a.pret; });
    } else if (sortare === "numeAZ") {
        lista.sort(function (a, b) {
            if (a.nume.toLowerCase() < b.nume.toLowerCase()) return -1;
            if (a.nume.toLowerCase() > b.nume.toLowerCase()) return 1;
            return 0;
        });
    }

    corp.innerHTML = "";
    var total = 0;

    for (var j = 0; j < lista.length; j++) {
        var item = lista[j];
        total += item.pret;

        var tr = document.createElement("tr");
        tr.innerHTML =
            "<td>" + (j + 1) + "</td>" +
            "<td>" + item.cod + "</td>" +
            "<td>" + item.nume + "</td>" +
            "<td>" + item.categorie + "</td>" +
            "<td>" + item.pret.toFixed(2) + "</td>" +
            "<td>" +
            "<button type='button' onclick='editeazaMaterial(" + item.indexOriginal + ")'>Modifică</button> " +
            "<button type='button' onclick='stergeMaterial(" + item.indexOriginal + ")'>Șterge</button>" +
            "</td>";
        corp.appendChild(tr);
    }

    document.getElementById("totalPret").textContent = total.toFixed(2) + " lei";
}

function salveazaMaterial(event) {
    event.preventDefault();

    var indexEditare = parseInt(document.getElementById("indexEditare").value, 10);
    var cod = document.getElementById("codMaterial").value.trim();
    var nume = document.getElementById("numeMaterial").value.trim();
    var categorie = document.getElementById("categorieMaterial").value;
    var pretText = document.getElementById("pretMaterial").value.trim();
    var mesaj = document.getElementById("mesajApp");

    if (cod === "" || nume === "" || pretText === "") {
        mesaj.textContent = "Eroare: niciun câmp nu poate fi gol sau format doar din spații!";
        mesaj.style.color = "red";
        return;
    }

    var pret = parseFloat(pretText);
    var parti = pretText.split(".");
    var arePreaMulteZecimale = (parti.length === 2 && parti[1].length > 2);

    if (isNaN(pret) || pret <= 0 || arePreaMulteZecimale) {
        mesaj.textContent = "Eroare: prețul trebuie să fie un număr > 0, cu cel mult două zecimale!";
        mesaj.style.color = "red";
        return;
    }

    var obiect = { cod: cod, nume: nume, categorie: categorie, pret: pret };

    if (indexEditare === -1) {
        materiale.push(obiect);
        mesaj.textContent = "Material adăugat cu succes!";
    } else {
        materiale[indexEditare] = obiect;
        mesaj.textContent = "Material modificat cu succes!";
    }
    mesaj.style.color = "green";

    localStorage.setItem(CHEIE_DATE, JSON.stringify(materiale));
    reseteazaFormular();
    afiseazaMateriale();
}

function editeazaMaterial(index) {
    var m = materiale[index];
    document.getElementById("indexEditare").value = index;
    document.getElementById("codMaterial").value = m.cod;
    document.getElementById("numeMaterial").value = m.nume;
    document.getElementById("categorieMaterial").value = m.categorie;
    document.getElementById("pretMaterial").value = m.pret;
    document.getElementById("btnSalveaza").textContent = "Salvează modificările";
}

function stergeMaterial(index) {
    var sigur = confirm("Sigur dorești să ștergi acest material?");
    if (sigur === true) {
        materiale.splice(index, 1);
        localStorage.setItem(CHEIE_DATE, JSON.stringify(materiale));
        afiseazaMateriale();
    }
}

function reseteazaFormular() {
    document.getElementById("formularMaterial").reset();
    document.getElementById("indexEditare").value = "-1";
    document.getElementById("btnSalveaza").textContent = "Adaugă material";
}
