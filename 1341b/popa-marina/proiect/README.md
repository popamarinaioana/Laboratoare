1.Calculul variantei
Numele meu este Popa -> are 4 litere: 4 mod 4 =
0+1=1; varianta este V1. => stil1.css = verde, stil2.css=albastru, imaginea animata = 25% din latime, 4 pasi , tabelele=80% centrat, campul numeric(D)=preț (lei): număr > 0, cu cel mult doua zecimale
verde  culoarea 1 #66B032 culoarea 2 #EBF7E3 culoarea 3 #9BD770 culoarea 4 #375F1B
albastru culoarea 1 #183BF0 culoarea 2 #DDE3FD culoarea 3 #798EF6 culoarea 4 #0A2299

2.Subiectele alese 
Am ales două subiecte legate direct de activitatea mea de zi cu zi la cursurile de robotică și STEAM pe care le predau copiilor, astfel încât site-ul să fie un ghid practic și ușor de urmărit atât pentru mine, cât și pentru părinți sau elevi: Activitățile practice desfasurate in cadrul cursurilor si Organizarea orarului pe grupe de vârstă și gestiunea materialelor 
 
 
3. Sectiuni A-D
   SECTIUNEA A
Am făcut toate cele patru pagini ale site-ului (`index.html`, `pagina1.html`, `pagina2.html` și `pagina3.html`) cu același antet, meniu, secțiune principală și footer, și am pus pozele în folderul `img/`. Problema întâlnită a fost că la început pozele nu apăreau pe pagină pentru că le pusesem direct lângă `index.html`, nu în folderul `img/`, iar poza animată era foarte mare fără CSS și logo-ul avea altă extensie (`.jpg` în loc de `.png`). Am rezolvat creând folderul `img/`, mutând toate pozele acolo și corectând numele fișierului în `logo.jpg`.
  SECTIUNEA B
Am creat cele două fișiere de stil în folderul `css/`: `stil1.css` și `stil2.css` , cu culorile variantei V1, meniul, chenare la poze, animația cu `@keyframes` pentru roboțel și tabelele centrate. Problema întâlnită a fost că la început nu se aplicau culorile pentru că pusesem fișierele direct lângă `index.html` în loc de folderul `css/`. Am rezolvat mutând ambele fișiere în folderul `css/`.

  SECTIUNEA C
Am adăugat două butoane în antet: unul schimbă site-ul din verde în albastru și ține minte ce am ales, iar celălalt schimbă culoarea din spatele textului, alternativ între două culori. Când pun mouse-ul pe poze, se fac alb-negru, iar când îl iau, se fac iar color.

 SECTIUNEA D
Pe pagina cu materialele am făcut o mică aplicație care merge doar după ce mă înregistrez și mă autentific cu nume și parolă (datele se salvează în `localStorage`). După ce intru pagina încarcă automat 8 materiale din fișierul `date/date.json` și le pune într-un tabel. Pot să adaug materiale noi, să le modific sau să le șterg (cu mesaj de confirmare) iar la final văd și totalul prețurilor. Formularul nu mă lasă să am câmpuri goale sau să pun un preț greșit trebuie să fie mai mare ca 0 și cu cel mult două zecimale. Am pus și căutare după nume, filtrare după categorie, sortare și un buton care readuce lista inițială de pe server.

5. Evenimentul ales la C
Pe pagina cu orarul, când dau click pe titlul „Orarul săptămânal”, apar două propoziții noi: una deasupra tabelului și una dedesubt. Dacă mai dau click o dată, nu se mai adaugă nimic.

4.Declaratia de utilizare a instrumentelor AI 
Am folosit un asistent AI (Gemini) pentru a mă ajuta să verific codul, să repar erorile care au apărut. Am testat personal toate paginile și funcționalitățile proiectului.
