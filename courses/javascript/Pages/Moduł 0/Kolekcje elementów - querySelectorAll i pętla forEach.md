# Kolekcje elementów: querySelectorAll i pętla forEach

Na stronie sklepu wyświetlasz 24 karty produktów, a każda z nich ma klasę `.karta`. Chcesz dodać przycisk „Zaznacz wszystkie”, który podświetli całą listę jednym kliknięciem.

Poznane wcześniej `document.querySelector(".karta")` tutaj nie wystarczy. Podświetli tylko pierwszą kartę od góry, a pozostałe 23 zignoruje, bo kończy szukanie od razu po znalezieniu pierwszego pasującego elementu.

Ręczne dopisywanie osobnych identyfikatorów (`#karta-1`, `#karta-2` aż do `#karta-24`) też prowadzi donikąd. Wystarczy, że jutro dojdą dwa nowe produkty w HTML, a kod przestanie łapać całą listę. Potrzebujesz więc metody, która pobierze wszystkie pasujące elementy naraz, oraz pętli, która przejdzie po każdym z nich po kolei.

---

## 📦 Pojedynczy element kontra kolekcja <code>NodeList</code>

Metoda `document.querySelector` zachowuje się jak szczypce: chwyta jeden konkretny element z drzewa DOM. Jeśli żaden znacznik nie pasuje do selektora, zwraca wartość `null`.

Metoda **`document.querySelectorAll`** działa inaczej. Przeszukuje całe drzewo dokumentu i zbiera każdy pasujący znacznik do jednego kontenera nazywanego **`NodeList`**.

Pomyśl o tej różnicy jak o magazynie. `querySelector` podaje Ci do ręki pojedynczy produkt. `querySelectorAll` stawia przed Tobą _**„karton”**_ z ponumerowanymi przegródkami: `0`, `1`, `2` i tak dalej.

```javascript
const pierwszaKarta = document.querySelector(".karta");
const wszystkieKarty = document.querySelectorAll(".karta");

console.log(pierwszaKarta);          // <div class="karta">...</div> (lub null)
console.log(wszystkieKarty);         // NodeList(24) [div.karta, div.karta, ...]
console.log(wszystkieKarty.length);  // 24
```

![](/public/courses/javascript/Images/konsola-query-selector-vs-queryselectorAll.png)

_**„Karton”**_ ma jedną ważną cechę: **zawsze istnieje jako obiekt**, nawet gdy w środku nic nie ma. Jeśli na stronie nie ma ani jednego elementu z klasą `.karta`, `querySelectorAll(".karta")` nie zwraca `null`. Zwraca pustą kolekcję `NodeList`, której właściwość `length` wynosi `0`.

| Cecha                          | `document.querySelector(selektor)` | `document.querySelectorAll(selektor)`             |
| :----------------------------- | :--------------------------------- | :------------------------------------------------ |
| Co zwraca przy trafieniu       | Pierwszy pasujący obiekt `Element` | Kolekcję `NodeList` ze wszystkimi trafieniami     |
| Co zwraca, gdy brak trafień    | `null`                             | Pustą kolekcję `NodeList` (`.length === 0`)       |
| Czy ma właściwość `.classList` | Tak (bezpośrednio na elemencie)    | Nie (`.classList` mają dopiero elementy w środku) |
| Czy ma właściwość `.length`    | Nie                                | Tak (zwraca liczbę znalezionych elementów)        |

> [!IMPORTANT]
> **Kluczowa zasada typów:** `querySelectorAll` nigdy nie zwraca `null`. Zawsze dostajesz obiekt `NodeList`, więc możesz bezpiecznie odczytać `lista.length` nawet wtedy, gdy selektor nic nie znalazł.
> ![](/public/courses/javascript/Images/konsola-query-selector-vs-queryselectorAll-zla-kalsa.png)

---

## 🔍 Dostęp do elementu w <code>NodeList</code>: indeks i przesunięcie (offset)

Porównaj dwa bardzo podobne zapisy. Pierwszy wywołuje `classList.add` na wyniku z `querySelector`, a drugi na wyniku z `querySelectorAll`:

```javascript
// 1. Działa: querySelector zwraca pojedynczy element DOM
const pierwszaKarta = document.querySelector(".karta");
pierwszaKarta.classList.add("aktywna");

// 2. BŁĄD: querySelectorAll zwraca kolekcję NodeList, nie pojedynczy element
const karty = document.querySelectorAll(".karta");
karty.classList.add("aktywna");
```

Drugi przypadek zatrzymuje działanie skryptu wyjątkiem:

<pre><code class="language-text" style="color: var(--task-bold-italic-color);">Uncaught TypeError: can't access property "add", wszystkieKarty.classList is undefined
</code></pre>

Obiekt `NodeList` jest kontenerem i sam nie posiada właściwości `classList` (`karty.classList` zwraca `undefined`, a wywołanie `.add()` na `undefined` rzuca `TypeError`).

Kolekcję `NodeList` możesz jednak traktować tak jak **tablicę**. Aby wyciągnąć ze środka konkretny element, wpisujesz w nawiasach kwadratowych `[ ]` jego **indeks**, czyli **offset** (przesunięcie względem pozycji startowej):

- `karty[0]` to przesunięcie `+0` (pierwszy element na samym początku kolekcji),
- `karty[1]` to przesunięcie `+1` (jeden krok w prawo od startu),
- `karty[2]` to przesunięcie `+2` (dwa kroki od startu).

<data-collection-index var-name="karty" collection-type="NodeList" items="Klawiatura, Mysz, Monitor, Słuchawki" action='.classList.add("aktywna")'></data-collection-index>

> [!WARNING]
> **Diagnostyka błędu:** Gdy widzisz w konsoli komunikat **_`Cannot read properties of undefined (reading 'add')`_** przy operacji na `classList`, spójrz na zmienną przed kropką. Prawie zawsze próbujesz modyfikować całą kolekcję z `querySelectorAll` zamiast pojedynczego elementu wyjętego przez indeks `[i]` albo w pętli.

---

## ⚙️ Iteracja po kolekcji: pętle <code>for</code>, <code>while</code>, <code>do...while</code> oraz metoda <code>forEach</code>

Skoro wiesz już, jak sięgnąć po pojedynczy element przez `karty[i]`, pojawia się praktyczne zadanie: jak wykonać ten sam zestaw instrukcji na **każdym** elemencie kolekcji `NodeList`, bez ręcznego wypisywania `karty[0]`, `karty[1]`, aż do `karty[23]`?

W JavaScript możesz przejść po indeksach od `0` do `karty.length - 1` za pomocą klasycznych pętli. Każda z nich realizuje tę samą pracę, ale inaczej pilnuje licznika i warunku zakończenia:

### 1. Pętla <code>for</code>

Najpopularniejsza pętla z licznikiem. Zbiera w jednym nagłówku trzy oddzielone średnikami części:
- **inicjalizację zmiennej iteratora** (`let i = 0`),
- **warunek kontynuacji** (`i < elementy.length`)
- **zmianę iteratora** po każdym obiegu (najczęściej inkrementację `i++`, a przy liczeniu wstecz dekrementację `i--`).

Przeklikaj kolejne kroki poniżej i zobacz, jak podświetlają się poszczególne części nagłówka `for` oraz jak przeglądarka na bieżąco renderuje listę `<ul>` po każdym `remove()`:

<data-loop-anatomy loop="for"></data-loop-anatomy>

### 2. Pętla <code>while</code>

Sprawdza warunek kontynuacji **przed** każdym wejściem do ciała. Zmienną iteratora (`let i = 0`) deklarujesz przed pętlą, a zmianę iteratora (`i++`) dopisujesz samodzielnie na końcu ciała (bez niej pętla nigdy się nie skończy i zawiesi kartę przeglądarki).

<data-loop-anatomy loop="while"></data-loop-anatomy>

### 3. Pętla <code>do...while</code>

Działa odwrotnie niż `while`: **najpierw** wykonuje ciało pętli, a dopiero na końcu sprawdza warunek kontynuacji. Gwarantuje co najmniej jedno wykonanie. Przy pracy z kolekcjami DOM niesie to pułapkę: jeśli `elementy` będzie puste (`elementy.length === 0`), `do...while` i tak wejdzie do środka dla `i = 0` i rzuci **_`TypeError`_** na `elementy[0]`.

<data-loop-anatomy loop="do-while"></data-loop-anatomy>

### 4. Dedykowana metoda <code>forEach</code>

Każda kolekcja `NodeList` udostępnia własną, dedykowaną metodę **`forEach`**, stworzoną specjalnie do iterowania po wszystkich jej elementach. Zamiast ręcznie pilnować zmiennej `i`, warunku `< elementy.length` oraz `i++`, przekazujesz funkcję strzałkową, którą silnik wywołuje automatycznie dla każdego kolejnego elementu:

<data-loop-anatomy loop="foreach"></data-loop-anatomy>

### Nazwy parametrów i pusta kolekcja w <code>forEach</code>

Nazwy `karta` oraz `indeks` w `forEach` wybierasz samodzielnie (równie dobrze zadziałają `(el, i)` albo `(produkt, numer)`). Dla silnika JavaScript liczy się wyłącznie **kolejność parametrów**:
- **pierwszy parametr** zawsze otrzymuje bieżący element HTML z kolekcji,
- **drugi parametr** jest opcjonalny i zawsze otrzymuje indeks tej iteracji liczony od zera (`0`, `1`, `2`, ...).

Jeśli nie potrzebujesz numeru iteracji, pomijasz drugi parametr i piszesz po prostu `karty.forEach((karta) => { ... })`. Co ważne, gdy `querySelectorAll` zwróci pustą kolekcję (`length === 0`), metoda `forEach` wykona zero obiegów i zakończy się bez żadnego błędu (inaczej niż niezabezpieczona pętla `do...while`).



---

## 🛠️ Warsztat 1: Numerowanie i podświetlanie listy kontrolnej

Zanim uzupełnisz pętlę, zwróć uwagę na dwa krótkie zapisy łączenia tekstu, z których skorzystasz w obu warsztatach:

```javascript
// Nawiasy przy (indeks + 1) gwarantują dodawanie liczb przed sklejeniem z tekstem:
element.textContent = (indeks + 1) + ". " + element.textContent;

// Operator += dopisuje nowy fragment na końcu istniejącego napisu:
element.textContent += " (-20%)";
```

Masz gotową listę 4 zadań administracyjnych w HTML. Każde zadanie ma klasę `.zadanie`. Uzupełnij pętlę `forEach` tak, aby:
1. dodać każdemu zadaniu klasę `gotowe` przez `classList.add("gotowe")`,
2. dopisać na początku tekstu każdego zadania jego numer liczony od 1 (`indeks + 1`, np. `1. Sprawdzić kopię zapasową bazy`),
3. wypisać łączną liczbę zadań w elemencie `#licznik`, korzystając z właściwości `zadania.length`.

<data-gate>
<data-code-runner language="javascript" sandbox="dom" title="Lista kontrolna serwera: numerowanie i klasa gotowe">
<template data-type="html">
<style>
  .zadania-panel {
    font-family: system-ui, -apple-system, sans-serif;
    padding: 18px;
    background: #1e293b;
    color: #f8fafc;
    border-radius: 12px;
    border: 1px solid #334155;
  }

  .zadania-panel h3 {
    margin: 0 0 12px 0;
    font-size: 1rem;
    color: #93c5fd;
  }

  .zadania-lista {
    list-style: none;
    padding: 0;
    margin: 0 0 14px 0;
    display: grid;
    gap: 8px;
  }

  .zadanie {
    padding: 10px 14px;
    background: #334155;
    border-left: 4px solid #64748b;
    border-radius: 8px;
    font-size: 0.92rem;
    transition: background-color 0.2s, border-color 0.2s, color 0.2s;
  }

  .zadanie.gotowe {
    background: #14532d;
    border-left-color: #22c55e;
    color: #dcfce7;
  }

  #licznik {
    margin: 0;
    font-size: 0.88rem;
    font-weight: 600;
    color: #fcd34d;
  }
</style>
<div class="zadania-panel">
  <h3>Lista kontrolna serwera</h3>
  <ul class="zadania-lista">
    <li class="zadanie">Sprawdzić kopię zapasową bazy</li>
    <li class="zadanie">Zaktualizować certyfikat SSL</li>
    <li class="zadanie">Oczyścić stare logi aplikacji</li>
    <li class="zadanie">Zweryfikować wolne miejsce na dysku</li>
  </ul>
  <p id="licznik">Liczba zadań: ?</p>
</div>
</template>
<template data-type="code">
const zadania = document.querySelectorAll(".zadanie");
const licznik = document.querySelector("#licznik");

zadania.forEach((zadanie, indeks) => {
  // 1. Dodaj klasę "gotowe" do bieżącego elementu zadanie

  // 2. Zmień zadanie.textContent, dopisując numer (indeks + 1) przed obecnym tekstem

});

// 3. Wpisz do licznik.textContent tekst zawierający zadania.length
</template>
<template data-type="requirements">
[
  {
    "id": "dom-all-classes",
    "text": "Wszystkie 4 zadania otrzymują klasę gotowe w drzewie DOM",
    "type": "dom-test",
    "assertions": [
      { "selector": ".zadanie:nth-child(1)", "classContains": "gotowe" },
      { "selector": ".zadanie:nth-child(2)", "classContains": "gotowe" },
      { "selector": ".zadanie:nth-child(3)", "classContains": "gotowe" },
      { "selector": ".zadanie:nth-child(4)", "classContains": "gotowe" }
    ]
  },
  {
    "id": "dom-numbering",
    "text": "Każde zadanie ma numer od 1 do 4 dopisany przed oryginalną treścią",
    "type": "dom-test",
    "assertions": [
      { "selector": ".zadanie:nth-child(1)", "textRegex": "^1\\.\\s+Sprawdzić kopię zapasową bazy$" },
      { "selector": ".zadanie:nth-child(2)", "textRegex": "^2\\.\\s+Zaktualizować certyfikat SSL$" },
      { "selector": ".zadanie:nth-child(3)", "textRegex": "^3\\.\\s+Oczyścić stare logi aplikacji$" },
      { "selector": ".zadanie:nth-child(4)", "textRegex": "^4\\.\\s+Zweryfikować wolne miejsce na dysku$" }
    ]
  },
  {
    "id": "dom-counter",
    "text": "Element #licznik wyświetla liczbę 4 odczytaną z kolekcji",
    "type": "dom-test",
    "assertions": [
      { "selector": "#licznik", "textIncludes": "4" }
    ]
  },
  {
    "id": "use-length",
    "text": "Kod odczytuje rozmiar kolekcji przez .length (zamiast wpisywać 4 na sztywno)",
    "type": "contains",
    "pattern": ".length"
  },
  {
    "id": "no-innerhtml",
    "text": "Nie używa niebezpiecznego innerHTML",
    "type": "not-contains",
    "pattern": "innerHTML"
  }
]
</template>
</data-code-runner>
</data-gate>

---

## ⚠️ Typowe błędy podczas pracy z kolekcjami

Zanim przejdziesz do samodzielnego zadania, poznaj trzy pomyłki, które najczęściej blokują kod początkujących. Każda z nich daje inny objaw w przeglądarce.

### 1. Pętla <code>forEach</code> wywołana na <code>querySelector</code>

Jeśli przez nieuwagę napiszesz `document.querySelector(".produkt")` zamiast `querySelectorAll`, otrzymasz pojedynczy element HTML. Pojedynczy element nie ma metody `forEach`, więc konsola wyrzuci błąd `TypeError: produkty.forEach is not a function`.

### 2. Brak kropki przed nazwą klasy

Zapis `document.querySelectorAll("produkt")` bez kropki na początku nie zgłasza żadnego błędu składni. Przeglądarka grzecznie szuka nieistniejącego znacznika `<produkt>`, znajduje zero wyników i zwraca pustą `NodeList`. Pętla `forEach` wykonuje wtedy zero iteracji, a strona wygląda tak, jakby kod w ogóle nie zadziałał.

> [!TIP]
> **Szybki test diagnostyczny:** Jeśli pętla `forEach` „nic nie robi” i w konsoli nie ma błędu, wpisz nad pętlą `console.log(produkty.length)`. Wartość `0` natychmiast wskazuje na literówkę w selektorze albo brak kropki przed nazwą klasy.

### 3. Wyświetlanie surowego indeksu użytkownikowi

Komputer liczy pozycje od `0`, bo indeks oznacza przesunięcie od początku kolekcji. Użytkownik spodziewa się listy zaczynającej się od `1`. Zawsze dodawaj `+ 1` w tekście wyświetlanym na ekranie, ale nigdy nie zmieniaj samej zmiennej sterującej.

---

## 🛠️ Warsztat 2: Masowa akcja „Wyprzedaż -20%”

Zbuduj obsługę przycisku przeceny w panelu sklepu. Na stronie znajduje się przycisk `#btn-promocja`, cztery karty z klasą `.produkt` oraz pole informacyjne `#liczba-produktow`.

Napisz od zera skrypt, który **dopiero po kliknięciu** przycisku `#btn-promocja`:
1. pobierze wszystkie karty `.produkt` metodą `document.querySelectorAll(".produkt")`,
2. przejdzie po nich pętlą `.forEach` z funkcją strzałkową,
3. każdej karcie doda klasę `przecena` za pomocą `classList.add("przecena")` oraz dopisze do jej tekstu etykietę `-20%` (na przykład `produkt.textContent += " (-20%)"`),
4. w elemencie `#liczba-produktow` wypisze komunikat zawierający liczbę przecenionych kart odczytaną przez `.length`.

Po uruchomieniu kodu kliknij przycisk w zakładce **Interaktywny Podgląd DOM** i sprawdź, czy wszystkie cztery produkty zmieniły wygląd i otrzymały etykietę.

<data-gate>
<data-code-runner language="javascript" sandbox="dom" title="Masowa akcja: Wyprzedaż -20%">
<template data-type="html">
<style>
  .sklep {
    font-family: system-ui, -apple-system, sans-serif;
    padding: 18px;
    background: #0f172a;
    color: #f8fafc;
    border-radius: 12px;
    border: 1px solid #1e293b;
  }

  .sklep-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    flex-wrap: wrap;
  }

  #btn-promocja {
    padding: 9px 16px;
    background: #ea580c;
    color: #ffffff;
    border: none;
    border-radius: 8px;
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
    transition: background-color 0.2s, transform 0.1s;
  }

  #btn-promocja:hover {
    background: #c2410c;
  }

  #btn-promocja:active {
    transform: translateY(1px);
  }

  #liczba-produktow {
    font-size: 0.86rem;
    color: #cbd5e1;
    margin: 0;
  }

  .siatka {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .produkt {
    padding: 12px 14px;
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 8px;
    font-size: 0.9rem;
    transition: background-color 0.2s, border-color 0.2s, color 0.2s;
  }

  .produkt.przecena {
    background: #431407;
    border-color: #f97316;
    color: #ffedd5;
    font-weight: 600;
  }
</style>
<div class="sklep">
  <div class="sklep-bar">
    <button id="btn-promocja" type="button">Aktywuj wyprzedaż -20%</button>
    <p id="liczba-produktow">Brak aktywnej promocji</p>
  </div>
  <div class="siatka">
    <div class="produkt">Klawiatura mechaniczna</div>
    <div class="produkt">Mysz bezprzewodowa</div>
    <div class="produkt">Słuchawki studyjne</div>
    <div class="produkt">Podkładka XL</div>
  </div>
</div>
</template>
<template data-type="code">
// 1. Pobierz przycisk #btn-promocja oraz akapit #liczba-produktow

// 2. Podepnij zdarzenie "click" do przycisku

// 3. Wewnątrz obsługi kliknięcia pobierz wszystkie .produkt przez querySelectorAll,
//    przejdź po nich pętlą forEach (dodaj klasę "przecena" i dopisz "-20%"),
//    a na końcu wypisz liczbę produktów (.length) w #liczba-produktow
</template>
<template data-type="requirements">
[
  {
    "id": "dom-before-click",
    "text": "Przed kliknięciem przycisku produkty nie są jeszcze przecenione",
    "type": "dom-test",
    "assertions": [
      { "selector": ".produkt:nth-child(1)", "classNotContains": "przecena" },
      { "selector": ".produkt:nth-child(4)", "classNotContains": "przecena" },
      { "selector": "#liczba-produktow", "textIncludes": "Brak aktywnej promocji" }
    ]
  },
  {
    "id": "dom-after-click-classes",
    "text": "Po kliknięciu #btn-promocja wszystkie 4 produkty dostają klasę przecena",
    "type": "dom-test",
    "actions": [
      { "type": "click", "selector": "#btn-promocja" }
    ],
    "assertions": [
      { "selector": ".produkt:nth-child(1)", "classContains": "przecena" },
      { "selector": ".produkt:nth-child(2)", "classContains": "przecena" },
      { "selector": ".produkt:nth-child(3)", "classContains": "przecena" },
      { "selector": ".produkt:nth-child(4)", "classContains": "przecena" }
    ]
  },
  {
    "id": "dom-after-click-labels",
    "text": "Po kliknięciu każdy produkt zachowuje swoją nazwę i zyskuje etykietę -20%",
    "type": "dom-test",
    "actions": [
      { "type": "click", "selector": "#btn-promocja" }
    ],
    "assertions": [
      { "selector": ".produkt:nth-child(1)", "textIncludes": "Klawiatura mechaniczna" },
      { "selector": ".produkt:nth-child(1)", "textIncludes": "-20%" },
      { "selector": ".produkt:nth-child(2)", "textIncludes": "Mysz bezprzewodowa" },
      { "selector": ".produkt:nth-child(2)", "textIncludes": "-20%" },
      { "selector": ".produkt:nth-child(3)", "textIncludes": "Słuchawki studyjne" },
      { "selector": ".produkt:nth-child(3)", "textIncludes": "-20%" },
      { "selector": ".produkt:nth-child(4)", "textIncludes": "Podkładka XL" },
      { "selector": ".produkt:nth-child(4)", "textIncludes": "-20%" }
    ]
  },
  {
    "id": "dom-after-click-count",
    "text": "Po kliknięciu #liczba-produktow wyświetla liczbę 4",
    "type": "dom-test",
    "actions": [
      { "type": "click", "selector": "#btn-promocja" }
    ],
    "assertions": [
      { "selector": "#liczba-produktow", "textIncludes": "4" }
    ]
  },
  {
    "id": "use-qsa-foreach-length",
    "text": "Skrypt korzysta z querySelectorAll, forEach oraz .length",
    "type": "regex",
    "pattern": "querySelectorAll[\\s\\S]*\\.forEach[\\s\\S]*\\.length"
  },
  {
    "id": "no-innerhtml",
    "text": "Nie używa niebezpiecznego innerHTML",
    "type": "not-contains",
    "pattern": "innerHTML"
  }
]
</template>
</data-code-runner>
</data-gate>

---

<details class="deep-dive">
<summary>
<span class="deep-dive-title">🔬 Pod maską: statyczny snapshot <code>NodeList</code> kontra żywa <code>HTMLCollection</code>, prototypy i koszt pętli</span>
<span class="deep-dive-badge">SILNIK DOM</span>
</summary>
<div class="deep-dive-content">

### Architektura pamięci: statyczny snapshot (<code>NodeList</code>) kontra żywy widok (<code>HTMLCollection</code>)

W specyfikacji WHATWG DOM istnieją dwa zupełnie różne modele kolekcji węzłów:

- **Statyczna `NodeList`** (zwracana przez `querySelectorAll`): w chwili wywołania silnik C++ przechodzi drzewo DOM, alokuje wektor wskaźników do pasujących węzłów (np. `HeapVector<Member<Node>>` w silniku Blink) i zwraca zamrożoną migawkę (*snapshot*). Późniejsze dodanie lub usunięcie elementów ze strony nie zmienia zawartości ani właściwości `.length` tej kolekcji.
- **Żywa `HTMLCollection`** (zwracana przez starsze metody `getElementsByClassName`, `getElementsByTagName` czy właściwość `el.children`) oraz żywa `NodeList` (z `el.childNodes`): nie kopiują wskaźników podczas wywołania. Tworzą leniwy widok powiązany z licznikiem wersji drzewa DOM. Przy każdym odczycie `kolekcja.length` lub `kolekcja[i]` silnik sprawdza, czy poddrzewo DOM uległo zmianie; jeśli tak, przelicza kolekcję od nowa.

Żywe kolekcje powodują klasyczny błąd logiczny podczas usuwania elementów w pętli `for`:

```javascript
// PUŁAPKA: getElementsByClassName zwraca ŻYWĄ HTMLCollection!
const elementy = document.getElementsByClassName("stary"); // [A, B, C, D]

for (let i = 0; i < elementy.length; i++) {
  elementy[i].remove();
}
// i = 0: usuwa A -> żywa kolekcja natychmiast kurczy się do [B, C, D]
// i = 1: usuwa C (bo B wskoczyło na indeks 0!) -> zostaje [B, D]
// i = 2: warunek 2 < 2 jest fałszywy -> pętla kończy się, a B i D przeżyły!
```

Statyczny snapshot z `querySelectorAll(".stary")` jest całkowicie odporny na ten błąd, ponieważ tablica wskaźników nie przesuwa się w trakcie usuwania węzłów z drzewa DOM.

### Łańcuch prototypów: dlaczego <code>NodeList</code> ma <code>forEach</code>, ale nie ma <code>map</code> ani <code>filter</code>

W konsoli deweloperskiej `NodeList` wygląda jak tablica, ale jej łańcuch prototypów to `NodeList.prototype -> Object.prototype`, bez udziału `Array.prototype`. W specyfikacji WebIDL interfejs `NodeList` jest oznaczony dyrektywą `iterable<Node>`, która automatycznie generuje na `NodeList.prototype` pięć metod: `forEach()`, `entries()`, `keys()`, `values()` oraz iterator `[Symbol.iterator]()`.

Brak `Array.prototype` oznacza, że bezpośrednie wywołanie metod tablicowych (`map`, `filter`, `reduce`, `find`) rzuca `TypeError`. Obecność `[Symbol.iterator]` pozwala jednak w jednej linii skopiować referencje do natywnej tablicy JS (`JSArray` w V8):

```javascript
const karty = document.querySelectorAll(".karta");

// karty.filter(...) -> TypeError: karty.filter is not a function

// Sposób 1: operator rozwinięcia (spread) tworzy prawdziwą tablicę
const aktywne = [...karty].filter((karta) => karta.classList.contains("aktywna"));

// Sposób 2: Array.from pozwala od razu mapować w locie (bez tablicy pośredniej)
const tytuly = Array.from(karty, (karta) => karta.textContent);
```

### Sterowanie pętlą w <code>forEach</code> kontra <code>for...of</code> oraz koszt mutacji DOM

Metoda `lista.forEach(callback)` wywołuje osobną funkcję zwrotną dla każdego elementu. Z tego powodu wewnątrz `forEach` nie wolno użyć instrukcji `break` ani `continue`. Słowo `return` w środku callbacku kończy wyłącznie bieżącą iterację (działa więc jak `continue`), a nie całą pętlę. Jeśli chcesz przerwać przeszukiwanie kolekcji natychmiast po znalezieniu szukanego elementu, użyj pętli `for...of`, która korzysta z `[Symbol.iterator]`:

```javascript
for (const karta of karty) {
  if (karta.textContent.includes("Promocja")) {
    karta.classList.add("wyrozniona");
    break; // przerywa całą pętlę natychmiast
  }
}
```

Przy masowych operacjach liczy się także koszt przeliczania układu strony (*Reflow*). Sama zmiana klasy lub tekstu na kilkudziesięciu elementach w `forEach` jest bardzo szybka, bo przeglądarka jedynie oznacza węzły flagą `NeedsStyleRecalc` i przelicza układ raz, po zakończeniu Twojego kodu JS. Jeśli jednak w każdej iteracji przeplatasz modyfikację DOM z odczytem geometrii (np. `karta.offsetHeight`), wymuszasz synchroniczne przeliczenie całego układu w każdym kroku pętli (*Layout Thrashing*). Gdy natomiast dodajesz do strony setki zupełnie nowych węzłów, buduj je najpierw w pamięci w kontenerze `document.createDocumentFragment()` i podepnij do DOM jednym wywołaniem `rodzic.append(fragment)`.

</div>
</details>

---

### <span class="header-koala"><span>🦾</span><span>🐨</span><span>🦾</span></span> Co masz wynieść z tej lekcji:

- **Pojedynczy element kontra kolekcja:** gdy potrzebujesz jednego konkretnego znacznika, użyj `document.querySelector` (może zwrócić `null`). Gdy operujesz na grupie elementów, użyj `document.querySelectorAll`, które zawsze zwraca kolekcję `NodeList` z właściwością `.length`.
- **Zakaz operacji bezpośrednio na kolekcji:** nigdy nie wywołuj `.classList` ani `.textContent` bezpośrednio na wyniku `querySelectorAll`. Kolekcja to kontener, więc taka operacja zawsze rzuci `TypeError`.
- **Pętla `forEach`:** używaj `lista.forEach((element, indeks) => { ... })`. Pierwszy parametr to bieżący element HTML, a drugi (opcjonalny) to jego indeks liczony od zera.
- **Szybka diagnostyka:** jeśli pętla `forEach` nie przynosi efektu i nie pokazuje błędu, sprawdź `lista.length` w konsoli: wartość `0` najczęściej oznacza brak kropki przed nazwą klasy lub literówkę w selektorze.

> [!TIP]
> Chcesz przećwiczyć `querySelectorAll` i masowe operacje na DOM na rozbudowanych arkuszach z gotowym HTML i CSS? Zobacz [Katalog zadań praktycznych](/arkusze/?qual=INF.03&tag=JS).
