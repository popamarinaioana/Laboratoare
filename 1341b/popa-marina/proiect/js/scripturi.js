//  SCHIMBARE STIL 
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

//ADAUGARE PARAGRAFE INAINTE SI DUPA TABEL IN pagina2.html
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
