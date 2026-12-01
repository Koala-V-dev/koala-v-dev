# Instrukcje warunkowe: if, else i switch

W poprzedniej lekcji podpiąłeś formularz pod zdarzenie `"submit"` i zablokowałeś przeładowanie strony przez `e.preventDefault()`. Tamten skrypt miał jednak jedną wadę: wyświetlał komunikat „Wiadomość wysłana!” nawet wtedy, gdy użytkownik kliknął przycisk z całkowicie pustym polem.

Prawdziwa aplikacja musi podejmować decyzje na podstawie danych. Jeśli pole jest puste, pokaż błąd; jeśli numer telefonu nie ma kierunkowego `+48`, dopisz go automatycznie; jeśli klient wybierze paczkomat, nalicz `12 zł`, a przy odbiorze osobistym `0 zł`. Do sterowania takimi rozgałęzieniami służą instrukcje warunkowe **`if`**, **`else`** oraz **`switch`**.

---

## 🔀 Instrukcja <code>if</code>, <code>else if</code> oraz <code>else</code>

Instrukcja **`if`** sprawdza warunek w nawiasach okrągłych. Jeśli wynik to **`true`**, wykonuje blok kodu w klamrach `{ ... }`. Jeśli **`false`**, przechodzi do kolejnej gałęzi **`else if`** albo do gałęzi awaryjnej **`else`**.

Silnik JavaScript sprawdza gałęzie **od góry do dołu** i wykonuje wyłącznie **pierwszą**, której warunek okaże się prawdziwy. Resztę pomija.

### Dwa sposoby myślenia o zakresach (przykład BMI)

Załóżmy, że masz zamienić liczbową wartość wskaźnika **BMI** na słowny komunikat według tabeli:

| Zakres BMI | Kategoria |
| :--- | :--- |
| poniżej `18.5` | Niedowaga |
| `18.5` do `24.9` | Norma |
| `25.0` do `29.9` | Nadwaga |
| `30.0` i więcej | Otyłość |

Możesz to zapisać na dwa poprawne sposoby:

1. **Zapis wprost z tabeli (przedziały z `&&`):** przepisujesz oba końce każdego zakresu (`bmi >= 18.5 && bmi < 25`). Kod jest poprawny, ale powtarzasz te same granice dwa razy.
2. **Zapis od najwyższego progu w dół (bez `&&`):** zaczynasz od `if (bmi >= 30)`. Jeśli ten warunek jest fałszywy, to w kolejnej gałęzi `else if (bmi >= 25)` masz już **pewność**, że `bmi` jest mniejsze od `30`. Nie musisz więc pisać `&& bmi < 30`: sama kolejność gałęzi załatwia górną granicę!

Przełączaj strategie w poniższej wizualizacji i przesuwaj suwak BMI. Sprawdź też trzecią zakładkę (**Pułapka: zła kolejność**), żeby zobaczyć, jak jeden zbyt szeroki warunek na górze zamienia resztę drabinki w martwy kod:

<data-branch-range mode="optimized" initial="27.5"></data-branch-range>

---

## ⚖️ Operatory porównania i operatory logiczne

Wewnątrz `if (...)` budujesz warunki za pomocą operatorów porównania oraz operatorów logicznych:

| Operator | Znaczenie | Przykład | Wynik |
| :--- | :--- | :--- | :--- |
| `===` | Równe (wartość **i typ**) | `5 === 5` | `true` |
| `!==` | Różne (wartość lub typ) | `"5" !== 5` | `true` |
| `<` / `<=` | Mniejsze / mniejsze lub równe | `8 <= 8` | `true` |
| `>` / `>=` | Większe / większe lub równe | `3 > 10` | `false` |
| `&&` | Logiczne **I** (oba muszą być prawdziwe) | `wiek >= 18 && zgoda` | `true`, gdy oba są `true` |
| `\|\|` | Logiczne **LUB** (wystarczy jeden prawdziwy) | `kod === "VIP" \|\| kwota >= 300` | `true`, gdy choć jeden jest `true` |
| `!` | Negacja (**NIE**: odwraca wynik) | `!jestZalogowany` | `true`, gdy zmienna jest `false` |

### Dlaczego zawsze piszemy <code>===</code> zamiast <code>==</code>

Podwójny znak równości `==` wykonuje przed porównaniem **niejawną konwersję typów**, co prowadzi do podchwytliwych błędów:

```javascript
"0" == 0      // true  (tekst "0" został po cichu zamieniony na liczbę 0)
"" == false   // true  (pusty napis zamieniony na false)
"5" == 5      // true

"0" === 0     // false (string i number to różne typy)
"" === false  // false
"5" === 5     // false
```

Potrójny znak `===` nigdy nie zgaduje typów. Jeśli porównujesz wartość z pola `<input>` (która zawsze jest napisem `string`) z liczbą `number`, użyj jawnej konwersji `Number(pole.value) === 5`.

### Wartości fałszywe (falsy)

Gdy wpiszesz do `if (wartosc)` coś, co nie jest bezpośrednio `true` ani `false`, JavaScript ocenia, czy ta wartość jest „prawdziwa” (*truthy*), czy „fałszywa” (*falsy*). Fałszywych wartości jest dokładnie sześć: `false`, `0`, `""` (pusty napis), `null`, `undefined` oraz `NaN`. Cała reszta (w tym `"0"`, `"false"` czy same spacje `"   "`) daje `true`.

---

## 🔤 Praca z tekstem z formularza: <code>.trim()</code>, <code>.startsWith()</code> i łączenie napisów

Dane wpisane przez użytkownika w `<input>` prawie nigdy nie są idealne: ktoś wklei numer telefonu ze spacjami na końcu, ktoś inny pominie kierunkowy `+48`. Zanim sięgniesz po wyrażenia regularne, w 90% prostych walidacji wystarczą trzy narzędzia wbudowane w każdy napis (`string`):

1. **`.trim()`:** usuwa białe znaki (spacje, tabulatory) z początku i końca napisu, nie zmieniając oryginału:
   ```javascript
   const surowy = "   601202303  ";
   const czysty = surowy.trim(); // "601202303"
   ```
2. **`.startsWith(tekst)`:** sprawdza, czy napis zaczyna się od podanego fragmentu, i zwraca `true` albo `false` (idealne do `if`):
   ```javascript
   const numer = "+48601202303";
   numer.startsWith("+48"); // true
   ```
3. **Konkatenacja (łączenie napisów):** sklejasz tekst operatorem `+` albo wygodnym **szablonem tekstowym** w grawisach (`` `...` `` z `${zmienna}` w środku):
   ```javascript
   const numer = "601202303";

   // Sposób 1: operator +
   const pelny1 = "+48" + numer;       // "+48601202303"

   // Sposób 2: szablon tekstowy (template literal)
   const pelny2 = `Zapisano: +48${numer}`; // "Zapisano: +48601202303"
   ```

<data-gate>
<data-connection-matcher title="Sprawdź się: jaki wynik da każde wyrażenie w JavaScript?">
  <div class="cmw-item" data-left="&quot;5&quot; === 5" data-right="false (różne typy: string i number)"></div>
  <div class="cmw-item" data-left="&quot;  abc  &quot;.trim()" data-right="&quot;abc&quot; (usunięte spacje z obu końców)"></div>
  <div class="cmw-item" data-left="&quot;+48601202303&quot;.startsWith(&quot;+48&quot;)" data-right="true (napis zaczyna się od prefiksu +48)"></div>
  <div class="cmw-item" data-left="&quot;+48&quot; + &quot;601202303&quot;" data-right="&quot;+48601202303&quot; (konkatenacja napisów)"></div>
  <div class="cmw-item" data-left="!(5 &gt; 10)" data-right="true (negacja wartości false)"></div>
</data-connection-matcher>
</data-gate>

---

## 🛠️ Warsztat 1: Walidacja i standaryzacja numeru telefonu

Użytkownicy wpisują w formularzu kontaktowym numer telefonu na dwa sposoby: albo samo 9 cyfr (`601202303`), albo od razu z polskim kierunkowym (`+48601202303`). Zdarza się też, że wkleją przypadkowe spacje na początku lub końcu.

Napisz obsługę zdarzenia `"submit"` na `#form-tel`, która:
1. zatrzymuje przeładowanie strony przez `e.preventDefault()`,
2. pobiera wpis z `#pole-tel` i czyści go metodą `.trim()`,
3. sprawdza w `if / else if / else`:
   - jeśli wpis jest pusty (`=== ""`) -> tekst `"Podaj numer telefonu!"`, klasa `"blad"` (usuń `"sukces"`),
   - jeśli wpis zaczyna się od `"+48"` (`startsWith("+48")`):
     - gdy `numer.length !== 12` -> tekst `"Numer z +48 musi mieć 12 znaków."`, klasa `"blad"` (usuń `"sukces"`),
     - w przeciwnym razie -> tekst `"Zapisano: " + numer`, klasa `"sukces"` (usuń `"blad"`),
   - w przeciwnym razie (użytkownik nie podał kierunkowego):
     - gdy `numer.length !== 9` -> tekst `"Numer bez kierunkowego musi mieć 9 cyfr."`, klasa `"blad"` (usuń `"sukces"`),
     - w przeciwnym razie -> **dopisuje kierunkowy przez konkatenację** (`"+48" + numer`), ustawia tekst `"Zapisano: +48" + numer`, klasa `"sukces"` (usuń `"blad"`).

<data-gate>
<data-code-runner language="javascript" sandbox="dom" title="Walidacja i standaryzacja numeru telefonu">
<template data-type="html">
<style>
  .panel-tel {
    font-family: system-ui, -apple-system, sans-serif;
    padding: 18px;
    background: #0f172a;
    color: #f8fafc;
    border-radius: 12px;
    border: 1px solid #1e293b;
    max-width: 480px;
  }

  .panel-tel h3 {
    margin: 0 0 12px 0;
    font-size: 1rem;
    color: #e2e8f0;
  }

  #form-tel {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 12px;
  }

  #pole-tel {
    flex: 1 1 220px;
    padding: 9px 12px;
    border-radius: 8px;
    border: 1px solid #334155;
    background: #1e293b;
    color: #f8fafc;
    font-size: 0.92rem;
  }

  #btn-zapisz-tel {
    padding: 9px 16px;
    border: none;
    border-radius: 8px;
    background: #2563eb;
    color: #ffffff;
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
  }

  #btn-zapisz-tel:hover {
    background: #1d4ed8;
  }

  #komunikat-tel {
    margin: 0;
    padding: 10px 12px;
    border-radius: 8px;
    background: #1e293b;
    border-left: 4px solid #64748b;
    font-size: 0.88rem;
    color: #cbd5e1;
  }

  #komunikat-tel.blad {
    background: #450a0a;
    border-left-color: #ef4444;
    color: #fecaca;
  }

  #komunikat-tel.sukces {
    background: #14532d;
    border-left-color: #22c55e;
    color: #dcfce7;
  }
</style>
<div class="panel-tel">
  <h3>Numer kontaktowy do kuriera</h3>
  <form id="form-tel">
    <input id="pole-tel" type="text" placeholder="np. 601202303 lub +48601202303" autocomplete="off">
    <button id="btn-zapisz-tel" type="submit">Zapisz numer</button>
  </form>
  <p id="komunikat-tel">Wpisz 9-cyfrowy numer telefonu (możesz podać +48).</p>
</div>
</template>
<template data-type="code">
const formTel = document.querySelector("#form-tel");
const poleTel = document.querySelector("#pole-tel");
const komunikat = document.querySelector("#komunikat-tel");

formTel.addEventListener("submit", (e) => {
  e.preventDefault();
  const numer = poleTel.value.trim();

  // Zwaliduj i ustandaryzuj numer telefonu (if / else if / else):

});
</template>
<template data-type="requirements">
[
  {
    "id": "dom-empty-phone",
    "text": "Puste pole (lub same spacje) ustawia klasę blad i komunikat o braku numeru",
    "type": "dom-test",
    "actions": [
      { "type": "setValue", "selector": "#pole-tel", "value": "   " },
      { "type": "dispatchEvent", "selector": "#form-tel", "event": "submit" }
    ],
    "assertions": [
      { "selector": "#komunikat-tel", "classContains": "blad" },
      { "selector": "#komunikat-tel", "classNotContains": "sukces" },
      { "selector": "#komunikat-tel", "textIncludes": "Podaj numer" }
    ]
  },
  {
    "id": "dom-short-phone",
    "text": "Za krótki numer bez kierunkowego ustawia klasę blad i informację o 9 cyfrach",
    "type": "dom-test",
    "actions": [
      { "type": "setValue", "selector": "#pole-tel", "value": "12345" },
      { "type": "dispatchEvent", "selector": "#form-tel", "event": "submit" }
    ],
    "assertions": [
      { "selector": "#komunikat-tel", "classContains": "blad" },
      { "selector": "#komunikat-tel", "classNotContains": "sukces" },
      { "selector": "#komunikat-tel", "textIncludes": "9" }
    ]
  },
  {
    "id": "dom-standardize-9-digits",
    "text": "Poprawny 9-cyfrowy numer ze spacjami zostaje oczyszczony i uzupełniony o +48",
    "type": "dom-test",
    "actions": [
      { "type": "setValue", "selector": "#pole-tel", "value": "  601202303  " },
      { "type": "dispatchEvent", "selector": "#form-tel", "event": "submit" }
    ],
    "assertions": [
      { "selector": "#komunikat-tel", "classContains": "sukces" },
      { "selector": "#komunikat-tel", "classNotContains": "blad" },
      { "selector": "#komunikat-tel", "textIncludes": "+48601202303" }
    ]
  },
  {
    "id": "dom-keep-existing-prefix",
    "text": "Poprawny numer z +48 przechodzi bez dublowania prefiksu (+48+48)",
    "type": "dom-test",
    "actions": [
      { "type": "setValue", "selector": "#pole-tel", "value": "+48500600700" },
      { "type": "dispatchEvent", "selector": "#form-tel", "event": "submit" }
    ],
    "assertions": [
      { "selector": "#komunikat-tel", "classContains": "sukces" },
      { "selector": "#komunikat-tel", "classNotContains": "blad" },
      { "selector": "#komunikat-tel", "textIncludes": "+48500600700" }
    ]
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

## 🛠️ Warsztat 2: Interaktywne FAQ z <code>&lt;details&gt;</code> i licznikiem

Połącz instrukcję `if / else`, funkcje strzałkowe i zdarzenia na realistycznym komponencie FAQ zbudowanym ze znaczników `<details>` i `<summary>`.

W HTML masz trzy sekcje (`#faq-1`, `#faq-2`, `#faq-3`) oraz licznik `#licznik-faq`. Napisz funkcję pomocniczą `przelaczFaq(aktywne, inne1, inne2)` i podepnij ją pod kliknięcie każdego `<summary>` (z `e.preventDefault()`, żeby samemu sterować otwieraniem):
1. Jeśli `aktywne.open` jest już `true` -> zamknij je (`aktywne.open = false;`).
2. W przeciwnym razie (`else`):
   - otwórz `aktywne` (`aktywne.open = true;`) i zamknij pozostałe dwie sekcje (`inne1.open = false; inne2.open = false;`),
   - sprawdź przez `if (!aktywne.classList.contains("przeczytane"))`: jeśli użytkownik otwiera tę sekcję po raz pierwszy, dodaj klasę `"przeczytane"`, zwiększ licznik `przeczytane++` i zaktualizuj tekst `#licznik-faq` przez konkatenację (np. `` `Przeczytano: ${przeczytane} / 3` ``).

<data-gate>
<data-code-runner language="javascript" sandbox="dom" title="Interaktywne FAQ (details + if/else)">
<template data-type="html">
<style>
  .faq-box {
    font-family: system-ui, -apple-system, sans-serif;
    padding: 18px;
    background: #0f172a;
    color: #f8fafc;
    border-radius: 12px;
    border: 1px solid #1e293b;
    max-width: 520px;
  }

  .faq-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
  }

  .faq-head h3 {
    margin: 0;
    font-size: 1rem;
  }

  #licznik-faq {
    padding: 4px 10px;
    border-radius: 999px;
    background: #1e293b;
    color: #38bdf8;
    font-size: 0.8rem;
    font-weight: 700;
  }

  .faq-item {
    margin-bottom: 8px;
    border-radius: 8px;
    border: 1px solid #334155;
    background: #1e293b;
    overflow: hidden;
  }

  .faq-item.przeczytane {
    border-color: #22c55e;
  }

  .faq-item summary {
    padding: 10px 14px;
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
    list-style: none;
  }

  .faq-item.przeczytane summary::after {
    content: " ✓";
    color: #22c55e;
  }

  .faq-item p {
    margin: 0;
    padding: 0 14px 12px;
    font-size: 0.86rem;
    color: #cbd5e1;
    line-height: 1.45;
  }
</style>
<div class="faq-box">
  <div class="faq-head">
    <h3>Najczęstsze pytania (FAQ)</h3>
    <span id="licznik-faq">Przeczytano: 0 / 3</span>
  </div>
  <details id="faq-1" class="faq-item">
    <summary id="sum-1">Ile trwa dostawa zamówienia?</summary>
    <p>Paczkomat dostarcza przesyłkę w 1–2 dni robocze, a kurier najczęściej kolejnego dnia.</p>
  </details>
  <details id="faq-2" class="faq-item">
    <summary id="sum-2">Jak zwrócić produkt?</summary>
    <p>Masz 14 dni od odbioru paczki na zwrot bez podawania przyczyny przez panel klienta.</p>
  </details>
  <details id="faq-3" class="faq-item">
    <summary id="sum-3">Czy otrzymam fakturę VAT?</summary>
    <p>Tak, faktura PDF pojawia się automatycznie na koncie tuż po opłaceniu zamówienia.</p>
  </details>
</div>
</template>
<template data-type="code">
const faq1 = document.querySelector("#faq-1");
const faq2 = document.querySelector("#faq-2");
const faq3 = document.querySelector("#faq-3");
const licznikFaq = document.querySelector("#licznik-faq");

let przeczytane = 0;

const przelaczFaq = (aktywne, inne1, inne2) => {
  // Napisz logikę otwierania/zamykania oraz zliczania przeczytanych pytań:

};

document.querySelector("#sum-1").addEventListener("click", (e) => {
  e.preventDefault();
  przelaczFaq(faq1, faq2, faq3);
});

document.querySelector("#sum-2").addEventListener("click", (e) => {
  e.preventDefault();
  przelaczFaq(faq2, faq1, faq3);
});

document.querySelector("#sum-3").addEventListener("click", (e) => {
  e.preventDefault();
  przelaczFaq(faq3, faq1, faq2);
});
</template>
<template data-type="requirements">
[
  {
    "id": "dom-open-first",
    "text": "Kliknięcie 1. pytania otwiera #faq-1, dodaje klasę przeczytane i ustawia licznik na 1",
    "type": "dom-test",
    "actions": [
      { "type": "click", "selector": "#sum-1" }
    ],
    "assertions": [
      { "selector": "#faq-1", "propEquals": { "prop": "open", "value": true } },
      { "selector": "#faq-1", "classContains": "przeczytane" },
      { "selector": "#licznik-faq", "textIncludes": "1 / 3" }
    ]
  },
  {
    "id": "dom-switch-closes-previous",
    "text": "Otwarcie 2. pytania zamyka #faq-1 i podbija licznik do 2 / 3",
    "type": "dom-test",
    "actions": [
      { "type": "click", "selector": "#sum-1" },
      { "type": "click", "selector": "#sum-2" }
    ],
    "assertions": [
      { "selector": "#faq-1", "propEquals": { "prop": "open", "value": false } },
      { "selector": "#faq-2", "propEquals": { "prop": "open", "value": true } },
      { "selector": "#faq-2", "classContains": "przeczytane" },
      { "selector": "#licznik-faq", "textIncludes": "2 / 3" }
    ]
  },
  {
    "id": "dom-no-double-count",
    "text": "Ponowne otwarcie już przeczytanego #faq-1 nie zwiększa licznika drugi raz",
    "type": "dom-test",
    "actions": [
      { "type": "click", "selector": "#sum-1" },
      { "type": "click", "selector": "#sum-2" },
      { "type": "click", "selector": "#sum-1" }
    ],
    "assertions": [
      { "selector": "#faq-1", "propEquals": { "prop": "open", "value": true } },
      { "selector": "#faq-2", "propEquals": { "prop": "open", "value": false } },
      { "selector": "#licznik-faq", "textIncludes": "2 / 3" }
    ]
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

## 🎛️ Instrukcja <code>switch</code> i pułapka brakującego <code>break</code>

Gdy porównujesz **jedną zmienną** z kilkoma konkretnymi wartościami (na przykład wyborem z listy `<select>` albo statusem zamówienia), długi ciąg `else if` robi się mało czytelny. W takim miejscu lepiej sprawdza się instrukcja **`switch`**:

```javascript
switch (statusZamowienia) {
  case "nowe":
    etykieta.textContent = "Przyjęte do realizacji";
    break;
  case "wyslane":
    etykieta.textContent = "Paczka jest w drodze";
    break;
  case "dostarczone":
    etykieta.textContent = "Odebrane przez klienta";
    break;
  default:
    etykieta.textContent = "Nieznany status";
}
```

Jak działa `switch`:
- Porównuje wartość w nawiasach ze wszystkimi etykietami `case` w sposób ścisły (identycznie jak `===`).
- Gdy znajdzie pasujący `case`, wykonuje kod aż do napotkania instrukcji **`break;`**.
- Jeśli żaden `case` nie pasuje, wykonuje sekcję **`default:`** (odpowiednik `else`).

### Pułapka: zapomniane <code>break</code> (fall-through)

Jeśli zapomnisz `break;` na końcu jednego `case`, JavaScript **nie zatrzyma się** przy następnej etykiecie. Przeleci dalej przez kolejne bloki (zjawisko nazywane *fall-through*) i nadpisze wcześniejszy wynik:

```javascript
let koszt = 0;

switch ("paczkomat") {
  case "paczkomat":
    koszt = 12; // brak break!
  case "kurier":
    koszt = 19; // wykona się mimo że wartość to "paczkomat"!
    break;
}
// koszt wynosi 19 zamiast 12!
```

Czasem *fall-through* wykorzystuje się celowo, aby połączyć kilka wartości pod jednym blokiem kodu:

```javascript
switch (dzien) {
  case "sobota":
  case "niedziela":
    typDnia = "Weekend";
    break;
  default:
    typDnia = "Dzień roboczy";
}
```

> [!WARNING]
> **Kiedy `if`, a kiedy `switch`:** Używaj `if / else if`, gdy sprawdzasz przedziały (`bmi >= 30`, `wiek < 18`) lub złożone warunki logiczne (`&&`, `||`). Używaj `switch`, gdy jedna zmienna przyjmuje skończony zbiór konkretnych wartości (np. opcje z `<select>`).

---

## 🛠️ Warsztat 3: Wybór metody dostawy w sklepie (<code>switch</code>)

W koszyku sklepu znajduje się lista rozwijana `<select id="wybor-dostawy">` oraz dwa pola podsumowania: `#koszt-dostawy` i `#czas-dostawy`.

Podepnij zdarzenie `"change"` do `#wybor-dostawy` i użyj instrukcji **`switch (e.target.value)`**, aby ustawić odpowiednie wartości:
- `"paczkomat"` -> `#koszt-dostawy`: `"12 zł"`, `#czas-dostawy`: `"1-2 dni robocze"`,
- `"kurier"` -> `#koszt-dostawy`: `"19 zł"`, `#czas-dostawy`: `"Następny dzień roboczy"`,
- `"odbior"` -> `#koszt-dostawy`: `"0 zł"`, `#czas-dostawy`: `"Dziś od 14:00"`,
- `default` -> `#koszt-dostawy`: `"-"`, `#czas-dostawy`: `"Wybierz metodę dostawy"`.

<data-gate>
<data-code-runner language="javascript" sandbox="dom" title="Wybór metody dostawy (switch)">
<template data-type="html">
<style>
  .panel-dostawa {
    font-family: system-ui, -apple-system, sans-serif;
    padding: 18px;
    background: #0f172a;
    color: #f8fafc;
    border-radius: 12px;
    border: 1px solid #1e293b;
    max-width: 460px;
  }

  .panel-dostawa label {
    display: block;
    font-size: 0.85rem;
    font-weight: 700;
    color: #94a3b8;
    margin-bottom: 6px;
  }

  #wybor-dostawy {
    width: 100%;
    padding: 9px 12px;
    border-radius: 8px;
    border: 1px solid #334155;
    background: #1e293b;
    color: #f8fafc;
    font-size: 0.92rem;
    margin-bottom: 14px;
  }

  .dostawa-podsumowanie {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .dostawa-kafelek {
    padding: 10px 12px;
    border-radius: 8px;
    background: #1e293b;
    border: 1px solid #334155;
  }

  .dostawa-etykieta {
    display: block;
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: #94a3b8;
    margin-bottom: 4px;
  }

  .dostawa-wartosc {
    font-size: 0.95rem;
    font-weight: 700;
    color: #38bdf8;
  }
</style>
<div class="panel-dostawa">
  <label for="wybor-dostawy">Metoda dostawy</label>
  <select id="wybor-dostawy">
    <option value="">Wybierz dostawę...</option>
    <option value="paczkomat">Paczkomat 24/7</option>
    <option value="kurier">Kurier pod drzwi</option>
    <option value="odbior">Odbiór osobisty w punkcie</option>
  </select>
  <div class="dostawa-podsumowanie">
    <div class="dostawa-kafelek">
      <span class="dostawa-etykieta">Koszt</span>
      <span id="koszt-dostawy" class="dostawa-wartosc">-</span>
    </div>
    <div class="dostawa-kafelek">
      <span class="dostawa-etykieta">Szacowany czas</span>
      <span id="czas-dostawy" class="dostawa-wartosc">Wybierz metodę dostawy</span>
    </div>
  </div>
</div>
</template>
<template data-type="code">
const selectDostawa = document.querySelector("#wybor-dostawy");
const kosztEl = document.querySelector("#koszt-dostawy");
const czasEl = document.querySelector("#czas-dostawy");

selectDostawa.addEventListener("change", (e) => {
  // Użyj instrukcji switch (e.target.value) i pamiętaj o break:

});
</template>
<template data-type="requirements">
[
  {
    "id": "dom-paczkomat",
    "text": "Wybór paczkomat ustawia koszt 12 zł i czas 1-2 dni robocze",
    "type": "dom-test",
    "actions": [
      { "type": "setValue", "selector": "#wybor-dostawy", "value": "paczkomat" },
      { "type": "dispatchEvent", "selector": "#wybor-dostawy", "event": "change" }
    ],
    "assertions": [
      { "selector": "#koszt-dostawy", "textEquals": "12 zł" },
      { "selector": "#czas-dostawy", "textIncludes": "1-2 dni" }
    ]
  },
  {
    "id": "dom-kurier",
    "text": "Wybór kurier ustawia koszt 19 zł i czas Następny dzień roboczy",
    "type": "dom-test",
    "actions": [
      { "type": "setValue", "selector": "#wybor-dostawy", "value": "kurier" },
      { "type": "dispatchEvent", "selector": "#wybor-dostawy", "event": "change" }
    ],
    "assertions": [
      { "selector": "#koszt-dostawy", "textEquals": "19 zł" },
      { "selector": "#czas-dostawy", "textIncludes": "Następny dzień" }
    ]
  },
  {
    "id": "dom-odbior",
    "text": "Wybór odbior ustawia koszt 0 zł i czas Dziś od 14:00",
    "type": "dom-test",
    "actions": [
      { "type": "setValue", "selector": "#wybor-dostawy", "value": "odbior" },
      { "type": "dispatchEvent", "selector": "#wybor-dostawy", "event": "change" }
    ],
    "assertions": [
      { "selector": "#koszt-dostawy", "textEquals": "0 zł" },
      { "selector": "#czas-dostawy", "textIncludes": "14:00" }
    ]
  },
  {
    "id": "dom-default",
    "text": "Powrót do pustej opcji uruchamia default i resetuje podsumowanie",
    "type": "dom-test",
    "actions": [
      { "type": "setValue", "selector": "#wybor-dostawy", "value": "kurier" },
      { "type": "dispatchEvent", "selector": "#wybor-dostawy", "event": "change" },
      { "type": "setValue", "selector": "#wybor-dostawy", "value": "" },
      { "type": "dispatchEvent", "selector": "#wybor-dostawy", "event": "change" }
    ],
    "assertions": [
      { "selector": "#koszt-dostawy", "textEquals": "-" },
      { "selector": "#czas-dostawy", "textIncludes": "Wybierz metodę" }
    ]
  },
  {
    "id": "use-switch-break",
    "text": "Kod korzysta z instrukcji switch oraz break",
    "type": "regex",
    "pattern": "switch\\s*\\([\\s\\S]*\\bbreak\\b"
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
<span class="deep-dive-title">🔬 Pod maską: krótkie spięcie (short-circuit), tablice skoków dla <code>switch</code> i przewidywanie rozgałęzień w CPU</span>
<span class="deep-dive-badge">SILNIK JS I CPU</span>
</summary>
<div class="deep-dive-content">

### Krótkie spięcie (short-circuit evaluation) w <code>&amp;&amp;</code> i <code>||</code>

Operatory logiczne `&&` oraz `||` w JavaScript (podobnie jak w C i C++) są **leniwe**: obliczają wyrażenie od lewej do prawej i zatrzymują się natychmiast, gdy wynik jest już przesądzony.

- W `A && B`: jeśli `A` jest fałszywe (*falsy*), silnik w ogóle nie wykonuje `B`.
- W `A || B`: jeśli `A` jest prawdziwe (*truthy*), silnik w ogóle nie wykonuje `B`.

To dlatego poniższy kod nigdy nie rzuci `TypeError`, nawet gdy element `#baner` nie istnieje na stronie (`baner === null`):

```javascript
const baner = document.querySelector("#baner");
baner && baner.classList.add("widoczny");
// Jeśli baner to null, prawa strona w ogóle się nie wykona.
```

### Jak kompilator zamienia <code>switch</code> na kod maszynowy (Jump Table)

Na poziomie asemblera (x86-64 / ARM64) pojedynczy `if` to para instrukcji: porównanie (`cmp`) i skok warunkowy (`jne` / `je`). Długi łańcuch 20 gałęzi `else if` wymaga w najgorszym razie wykonania 20 kolejnych porównań, czyli złożoności $O(n)$.

Gdy jednak w języku C, C++ lub w gorącym kodzie skompilowanym przez JIT w V8 (TurboFan) użyjesz `switch` dla gęstych liczb całkowitych (np. `case 0:` .. `case 15:`), kompilator buduje w pamięci **tablicę skoków (*jump table*)** zawierającą adresy początków poszczególnych bloków. Zamiast sprawdzać 15 warunków po kolei, procesor wykonuje jeden skok pośredni w czasie $O(1)$:

```asm
; Sprawdzenie zakresu i bezpośredni skok z tablicy adresów (x86-64):
cmp  eax, 15
ja   .default_case
jmp  [jump_table + rax*8]
```

### Koszt błędnego przewidywania skoku (Branch Misprediction)

Nowoczesny procesor nie czeka z pobieraniem kolejnych instrukcji, aż sprawdzi wynik warunku w `if`. Wewnątrz potoku (pipeline o głębokości 14–19 etapów) działa sprzętowy **predyktor rozgałęzień (*branch predictor*)**, który zgaduje, w którą gałąź `if` wejdzie program, i wykonuje ją spekulatywnie z wyprzedzeniem.

Jeśli predyktor trafi, `if` kosztuje niemal 0 dodatkowych cykli. Jeśli jednak dane są nieprzewidywalne (np. losowe wartości w wielkiej pętli), procesor musi wyrzucić całą spekulatywnie wykonaną pracę z potoku (*pipeline flush*) i cofnąć się do właściwej gałęzi, co kosztuje około **15–20 cykli zegara** na każdą pomyłkę. Właśnie dlatego pętla z warunkiem `if (x > 128)` na milionie posortowanych liczb potrafi działać w C++ i JS kilkukrotnie szybciej niż na tym samym milionie liczb w losowej kolejności.

</div>
</details>

---

### <span class="header-koala"><span>🦾</span><span>🐨</span><span>🦾</span></span> Co masz wynieść z tej lekcji:

- **Kolejność w `if / else if / else`:** silnik wykonuje tylko pierwszą pasującą gałąź. Układając progi od najwyższego w dół, unikasz powtarzania granic w `&&` i chronisz kod przed martwymi gałęziami.
- **Ścisłe porównanie `===` i `!==`:** unikaj `==`, bo niejawna konwersja typów potrafi uznać `"" == false` i `"0" == 0` za prawdę.
- **Czyszczenie i standaryzacja napisów:** `.trim()` usuwa spacje z końców wpisu, `.startsWith(...)` sprawdza prefiks bez regexów, a `+` lub `` `${...}` `` łączy tekst w gotowy komunikat.
- **Instrukcja `switch`:** świetna, gdy porównujesz jedną zmienną ze zbiorem konkretnych wartości (np. `<select>`). Zawsze kończ blok `case` słowem `break;`, chyba że świadomie łączysz kilka przypadków.

> [!TIP]
> Chcesz poćwiczyć `if/else` i `switch` na rozbudowanych kalkulatorach i konfiguratorach z gotowym HTML i CSS? Zobacz [Katalog zadań praktycznych](/arkusze/?qual=INF.03&tag=JS).
