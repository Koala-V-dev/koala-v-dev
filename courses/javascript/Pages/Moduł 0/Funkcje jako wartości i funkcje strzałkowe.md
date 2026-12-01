# Funkcje jako wartości i funkcje strzałkowe

W poprzedniej lekcji napisałeś skrypt, który pobierał elementy drzewa DOM i aktualizował podsumowanie koszyka. Taki skrypt wykonuje się jednak dokładnie raz: natychmiast po załadowaniu strony.

Co zrobisz, gdy aplikacja musi zmienić komunikat alertu w czterech różnych momentach działania? Kopiowanie tych samych pięciu linii kodu w każde miejsce szybko zamienia skrypt w trudny do utrzymania bałagan. Jeszcze większy problem pojawia się wtedy, gdy chcesz przekazać przeglądarce instrukcję, którą ma uruchomić dopiero w przyszłości.

Rozwiązaniem obu tych problemów są funkcje traktowane jako zwykłe wartości oraz nowoczesny zapis funkcji strzałkowych.

---

## 🧩 Funkcja klasyczna jako nazwany przepis

Zanim przejdziesz do zapisu strzałkowego, zobacz klasyczną deklarację funkcji. Słowo kluczowe `function` tworzy nazwany blok instrukcji, który możesz uruchamiać wielokrotnie z różnymi danymi wejściowymi.

```javascript
function ustawKomunikat(tekst) {
  const pole = document.querySelector("#komunikat");
  pole.textContent = tekst;
}
```

Przeanalizuj trzy elementy tej konstrukcji:
- *`ustawKomunikat`*: nazwa funkcji, po której odwołujesz się do przepisu.
- *`tekst`*: **parametr**, czyli lokalna zmienna czekająca na dane wejściowe.
- `{ ... }`: **ciało funkcji**, czyli instrukcje uruchamiane dopiero w chwili wywołania.

Sama definicja funkcji nie zmienia jeszcze niczego na stronie. Silnik JavaScript zapisuje przepis w pamięci i przechodzi do kolejnej linii. Dopiero wywołanie funkcji z nawiasami i argumentem uruchamia jej wnętrze:

```javascript
ustawKomunikat("Połączenie nawiązane");
ustawKomunikat("Zapisano ustawienia");
```

Funkcja może też obliczyć wynik i oddać go z powrotem do miejsca wywołania za pomocą słowa kluczowego **`return`** (na przykład `return cena - znizka;`). Jeśli w funkcji nie ma instrukcji `return`, silnik automatycznie zwraca wartość `undefined`.

---

## 📦 Funkcja jako wartość w zmiennej <code>const</code>

W JavaScript **funkcja jest zwykłą wartością** (funkcją pierwszej kategorii). Możesz ją zapisać w zmiennej **`const`** dokładnie tak samo, jak zapisujesz liczbę `42`, napis `"Online"` albo referencję do węzła DOM. Taki zapis nazywa się **wyrażeniem funkcyjnym**.

```javascript
const ustawKomunikat = function(tekst) {
  const pole = document.querySelector("#komunikat");
  pole.textContent = tekst;
};
```

Spójrz na prawą stronę znaku `=`. Po słowie `function` brakuje nazwy, ponieważ funkcja siedzi bezpośrednio pod etykietą `const ustawKomunikat`. Funkcję bez własnej nazwy nazywamy **funkcją anonimową**.

Zapisywanie funkcji w **`const`** chroni ją przed przypadkowym nadpisaniem w dalszej części programu. Jednocześnie pokazuje wprost, że nazwa funkcji jest zwykłą zmienną wskazującą na obiekt w pamięci.

---

## ➡️ Ewolucja do funkcji strzałkowej

Zapis `const nazwa = function(parametr) { ... }` działa poprawnie, ale w codziennej pracy jest rozwlekły. Szczególnie wtedy, gdy przekazujesz krótkie funkcje anonimowe wprost do metod przeglądarki.

Standard języka wprowadził krótszy zapis: **funkcję strzałkową** z operatorem `=>`. Zobacz krok po kroku, jak klasyczna funkcja zamienia się w strzałkową:

```javascript
// Krok 1: Deklaracja klasyczna
function policzRabat(cena, znizka) {
  return cena - znizka;
}

// Krok 2: Wyrażenie funkcyjne zapisane w const
const policzRabat = function(cena, znizka) {
  return cena - znizka;
};

// Krok 3: Usunięcie słowa function i dodanie strzałki => po nawiasach
const policzRabat = (cena, znizka) => {
  return cena - znizka;
};
```

W funkcji strzałkowej zachowujesz dokładnie tę samą logikę, ale pozbywasz się powtarzalnego słowa `function`.  
Znak `=>` czytaj w myślach jako „przekazuje parametry do bloku instrukcji”.

Zobacz trzy warianty listy parametrów, które spotkasz w kodzie każdego dnia:

| Liczba parametrów | Zapis funkcji strzałkowej | Przykład użycia                                           |
| :---------------- | :------------------------ | :-------------------------------------------------------- |
| Zero parametrów   | `() => { ... }`           | `const wyczysc = () => { pole.textContent = ""; };`       |
| Jeden parametr    | `(tekst) => { ... }`      | `const pokaz = (tekst) => { pole.textContent = tekst; };` |
| Wiele parametrów  | `(a, b) => { ... }`       | `const dodaj = (a, b) => { return a + b; };`              |

> [!TIP]
> Przy jednym parametrze JavaScript pozwala pominąć nawiasy (`tekst => { ... }`), jednak na początku nauki zawsze pisz nawiasy `(tekst) => { ... }`. Jednolity zapis zmniejsza ryzyko błędu składniowego, gdy później dopiszesz drugi parametr.

---

## 🛠️ Warsztat 1: Jedna funkcja strzałkowa dla trzech pasków alertów

W panelu aplikacji masz trzy paski powiadomień: `#alert-baza`, `#alert-platnosci` oraz `#alert-poczta`. Każdy z nich zawiera w środku akapit z klasą `.alert-tresc`.

Zamiast powtarzać te same linijki trzy razy, napisz jedną funkcję strzałkową i użyj jej kolejno na wszystkich trzech referencjach:
1. Pobierz referencje do `#alert-baza`, `#alert-platnosci` oraz `#alert-poczta` w zmiennych `const`.
2. Zdefiniuj funkcję strzałkową `const ustawAlert = (element, wiadomosc, typ) => { ... }`, która:
   - znajduje wewnątrz `element` akapit `.alert-tresc` i ustawia mu `textContent` na `wiadomosc`,
   - usuwa z `element` klasy `"info"`, `"sukces"` i `"blad"`, a następnie dodaje klasę z parametru `typ`.
3. Wywołaj `ustawAlert` kolejno na trzech referencjach:
   - `#alert-baza`: `"Połączenie aktywne"`, typ `"sukces"`,
   - `#alert-platnosci`: `"Błąd autoryzacji"`, typ `"blad"`,
   - `#alert-poczta`: `"Kolejka: 3 wiadomości"`, typ `"info"`.

<data-gate>
  <data-code-runner language="javascript" sandbox="dom" title="Sterownik pasków alertów">
    <template data-type="html">
<style>
  .alert-lista {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-width: 420px;
    font-family: system-ui, -apple-system, sans-serif;
  }

  .alert-box {
    padding: 12px 16px;
    border-radius: 8px;
    border-left: 5px solid #64748b;
    background: #f1f5f9;
    color: #334155;
  }

  .alert-box.info {
    background: #eff6ff;
    border-color: #2563eb;
    color: #1e3a8a;
  }

  .alert-box.sukces {
    background: #f0fdf4;
    border-color: #16a34a;
    color: #14532d;
  }

  .alert-box.blad {
    background: #fef2f2;
    border-color: #dc2626;
    color: #7f1d1d;
  }

  .alert-naglowek {
    font-size: 0.74rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    opacity: 0.75;
    margin: 0 0 3px;
  }

  .alert-tresc {
    margin: 0;
    font-weight: 600;
    font-size: 0.94rem;
  }
</style>

<div class="alert-lista">
  <div id="alert-baza" class="alert-box info">
    <p class="alert-naglowek">Baza danych</p>
    <p class="alert-tresc">Sprawdzanie statusu...</p>
  </div>

  <div id="alert-platnosci" class="alert-box info">
    <p class="alert-naglowek">Bramka płatności</p>
    <p class="alert-tresc">Sprawdzanie statusu...</p>
  </div>

  <div id="alert-poczta" class="alert-box blad">
    <p class="alert-naglowek">Serwer poczty</p>
    <p class="alert-tresc">Sprawdzanie statusu...</p>
  </div>
</div>
    </template>
    <template data-type="code">
// 1. Pobierz referencje do #alert-baza, #alert-platnosci oraz #alert-poczta:
const alertBaza = document.querySelector("#alert-baza");

// 2. Napisz funkcję strzałkową const ustawAlert = (element, wiadomosc, typ) => { ... }:

// 3. Wywołaj ustawAlert kolejno dla wszystkich trzech referencji:

    </template>
    <template data-type="requirements">
      [
        {
          "id": "baza-text",
          "text": "Pasek #alert-baza (.alert-tresc) wyświetla \"Połączenie aktywne\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#alert-baza .alert-tresc", "mode": "textEquals", "expected": "Połączenie aktywne" }
        },
        {
          "id": "baza-class",
          "text": "Pasek #alert-baza ma klasę \"sukces\" (bez starej klasy \"info\")",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#alert-baza", "mode": "classContains", "expected": "sukces" }
        },
        {
          "id": "baza-no-info",
          "text": "Pasek #alert-baza nie ma już starej klasy \"info\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#alert-baza", "mode": "classNotContains", "expected": "info" }
        },
        {
          "id": "platnosci-text",
          "text": "Pasek #alert-platnosci (.alert-tresc) wyświetla \"Błąd autoryzacji\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#alert-platnosci .alert-tresc", "mode": "textEquals", "expected": "Błąd autoryzacji" }
        },
        {
          "id": "platnosci-class",
          "text": "Pasek #alert-platnosci ma klasę \"blad\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#alert-platnosci", "mode": "classContains", "expected": "blad" }
        },
        {
          "id": "poczta-text",
          "text": "Pasek #alert-poczta (.alert-tresc) wyświetla \"Kolejka: 3 wiadomości\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#alert-poczta .alert-tresc", "mode": "textEquals", "expected": "Kolejka: 3 wiadomości" }
        },
        {
          "id": "poczta-class",
          "text": "Pasek #alert-poczta ma klasę \"info\" (bez starej klasy \"blad\")",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#alert-poczta", "mode": "classContains", "expected": "info" }
        },
        {
          "id": "poczta-no-blad",
          "text": "Pasek #alert-poczta nie ma już starej klasy \"blad\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#alert-poczta", "mode": "classNotContains", "expected": "blad" }
        },
        {
          "id": "no-classic-function-ws1",
          "text": "Składnia: użyto funkcji strzałkowej (bez słowa function)",
          "type": "not-contains",
          "pattern": "function "
        },
        {
          "id": "no-innerhtml-ws1",
          "text": "Bezpieczeństwo: rozwiązanie nie używa innerHTML",
          "type": "not-contains",
          "pattern": "innerHTML"
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

## ⚖️ Kluczowe rozróżnienie: <span class="color-blue">nazwa</span> kontra <span class="color-blue">nazwa()</span>

Zrozumienie różnicy między samą nazwą funkcji a jej wywołaniem oszczędzi Ci godzin szukania błędów przy zdarzeniach i pętlach.

- *`pokazStatus`* (bez nawiasów): to **referencja do funkcji**, czyli sam przepis. Nic się w tym momencie nie wykonuje.
- *`pokazStatus()`* (z nawiasami): to **natychmiastowe wywołanie funkcji**. Operator `()` uruchamia kod wewnątrz funkcji tu i teraz, a w miejscu wywołania wstawia jej wynik (`return` albo `undefined`).

### 🔮 Przewidywanie: trzy warianty tego samego przepisu

Przeanalizuj poniższe trzy fragmenty kodu, zakładając, że każdy z nich uruchamiasz osobno:

```javascript
// Wariant A
const uruchomAlarm = () => {
  console.log("ALARM!");
};
```

```javascript
// Wariant B
const uruchomAlarm = () => {
  console.log("ALARM!");
};
const wynik = uruchomAlarm();
```

```javascript
// Wariant C
const uruchomAlarm = () => {
  console.log("ALARM!");
};
const kopiaPrzepisu = uruchomAlarm;
```

> [!IMPORTANT]
> Przed spojrzeniem niżej odpowiedz sobie na dwa pytania:
> 1. W którym wariancie w konsoli pojawi się napis `"ALARM!"`?
> 2. Co siedzi w zmiennej `wynik` (Wariant B), a co w `kopiaPrzepisu` (Wariant C)?

### 🔎 Jak zachowuje się silnik JavaScript

- **Wariant A**: konsola pozostaje pusta. Zapisaliśmy przepis w pamięci pod nazwą `uruchomAlarm`, ale nigdzie nie użyliśmy nawiasów `()`.
- **Wariant B**: w konsoli pojawia się `"ALARM!"`, ponieważ nawiasy `()` od razu uruchomiły funkcję. Brakuje w niej instrukcji `return`, więc w zmiennej `wynik` ląduje wartość **_`undefined`_**.
- **Wariant C**: konsola pozostaje pusta, bo brakuje nawiasów `()`. Zmienna `kopiaPrzepisu` trzyma referencję do tej samej **funkcji w pamięci** co `uruchomAlarm`. Możesz ją uruchomić później przez `kopiaPrzepisu()`.

---

## 🔁 Funkcja zwrotna (<span class="color-blue">callback</span>): przekazywanie przepisu dalej

Skoro funkcja jest zwykłą wartością, możesz przekazać ją jako argument do innej funkcji. Funkcję przekazaną jako argument, którą inna funkcja uruchamia w odpowiednim momencie, nazywamy _**funkcją zwrotną**_ (*callback*).

Przejdź krok po kroku oba warianty poniżej: najpierw poprawne przekazanie referencji `wyswietlSukces`, a potem typowy błąd z nawiasami `wyswietlSukces()`, który kończy się **_`TypeError: zadanie is not a function`_**:

<data-execution-tracer lang="js" scenario="callback"></data-execution-tracer>

Dla jednorazowego zadania możesz przekazać anonimową funkcję strzałkową bezpośrednio jako argument, bez tworzenia osobnej zmiennej:

```javascript
wykonajZLogiem(() => {
  console.log("Jednorazowe zadanie wykonane.");
});
```

Dokładnie ten sam mechanizm zobaczysz w kolejnej lekcji przy obsłudze kliknięć przycisków oraz przy iterowaniu po listach elementów.

---

## 🚀 Warsztat 2: Publikacja wpisu przez funkcję zwrotną (callback)

W panelu redakcyjnym masz kartę wpisu `#karta-wpisu` w trybie szkicu (`szkic`), nagłówek `#tytul-wpisu`, etykietę `#status-wpisu`, zablokowany przycisk `#btn-udostepnij` oraz pasek ostatniej operacji `#log-publikacji`.

W edytorze masz już gotową funkcję nadrzędną `uruchomZLogiem(komunikat, akcja)`, która wpisuje `komunikat` do `#log-publikacji`, a następnie uruchamia przekazaną funkcję zwrotną `akcja()`.

Twoje zadanie:
1. Pobierz referencje do `#karta-wpisu`, `#tytul-wpisu`, `#status-wpisu` oraz `#btn-udostepnij`.
2. Napisz funkcję strzałkową `oznaczJakoOpublikowany`, która usuwa klasę `"szkic"` z `#karta-wpisu`, dodaje klasę `"opublikowany"` i zmienia `#status-wpisu` na `"Opublikowany"`.
3. Wywołaj `uruchomZLogiem("Zmieniono status wpisu", oznaczJakoOpublikowany)`, przekazując **samą referencję** bez nawiasów.
4. Wywołaj `uruchomZLogiem` po raz drugi, tym razem przekazując **anonimową funkcję strzałkową** bezpośrednio w argumencie: wpisz komunikat `"Wpis gotowy do udostępnienia"`, a wewnątrz anonimowej funkcji zmień `#tytul-wpisu` na `"Poradnik DOM"` oraz odblokuj przycisk `#btn-udostepnij`.

<data-gate>
  <data-code-runner language="javascript" sandbox="dom" title="Publikacja wpisu przez callback">
    <template data-type="html">
<style>
  .wpis-karta {
    max-width: 420px;
    padding: 18px;
    border-radius: 12px;
    border: 2px solid #cbd5e1;
    background: #f8fafc;
    color: #0f172a;
    font-family: system-ui, -apple-system, sans-serif;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .wpis-karta.szkic {
    border-color: #94a3b8;
    background: #f8fafc;
  }

  .wpis-karta.opublikowany {
    border-color: #16a34a;
    background: #f0fdf4;
  }

  .wpis-gora {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }

  .wpis-tytul {
    margin: 0;
    font-size: 1.08rem;
  }

  .wpis-status {
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 0.76rem;
    font-weight: 700;
    background: #e2e8f0;
    color: #334155;
  }

  .wpis-karta.opublikowany .wpis-status {
    background: #dcfce7;
    color: #166534;
  }

  .wpis-log {
    margin: 0;
    padding: 8px 10px;
    border-radius: 6px;
    background: rgba(15, 23, 42, 0.06);
    font-family: Consolas, monospace;
    font-size: 0.8rem;
    color: #334155;
  }

  .wpis-btn {
    padding: 9px 14px;
    border: none;
    border-radius: 8px;
    background: #0284c7;
    color: #ffffff;
    font-size: 0.9rem;
    font-weight: 700;
    cursor: pointer;
  }

  .wpis-btn:disabled {
    background: #94a3b8;
    cursor: not-allowed;
  }
</style>

<article id="karta-wpisu" class="wpis-karta szkic">
  <div class="wpis-gora">
    <h3 id="tytul-wpisu" class="wpis-tytul">Nowy szkic bez tytułu</h3>
    <span id="status-wpisu" class="wpis-status">Szkic</span>
  </div>
  <p id="log-publikacji" class="wpis-log">Ostatnia akcja: brak</p>
  <button id="btn-udostepnij" class="wpis-btn" disabled>Udostępnij link</button>
</article>
    </template>
    <template data-type="code">
const logEl = document.querySelector("#log-publikacji");

// Gotowa funkcja przyjmująca callback:
const uruchomZLogiem = (komunikat, akcja) => {
  logEl.textContent = komunikat;
  akcja();
};

// 1. Pobierz referencje do #karta-wpisu, #tytul-wpisu, #status-wpisu i #btn-udostepnij.
// 2. Napisz funkcję strzałkową oznaczJakoOpublikowany.
// 3. Wywołaj uruchomZLogiem("Zmieniono status wpisu", oznaczJakoOpublikowany).
// 4. Wywołaj uruchomZLogiem("Wpis gotowy do udostępnienia", () => { ... }) z anonimową funkcją.

    </template>
    <template data-type="requirements">
      [
        {
          "id": "post-removed-draft",
          "text": "Karta #karta-wpisu nie ma już klasy \"szkic\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#karta-wpisu", "mode": "classNotContains", "expected": "szkic" }
        },
        {
          "id": "post-added-published",
          "text": "Karta #karta-wpisu ma klasę \"opublikowany\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#karta-wpisu", "mode": "classContains", "expected": "opublikowany" }
        },
        {
          "id": "post-status-text",
          "text": "Etykieta #status-wpisu wyświetla \"Opublikowany\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#status-wpisu", "mode": "textEquals", "expected": "Opublikowany" }
        },
        {
          "id": "post-title-updated",
          "text": "Nagłówek #tytul-wpisu wyświetla \"Poradnik DOM\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#tytul-wpisu", "mode": "textEquals", "expected": "Poradnik DOM" }
        },
        {
          "id": "post-share-enabled",
          "text": "Przycisk #btn-udostepnij jest odblokowany (disabled === false)",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#btn-udostepnij", "mode": "propEquals", "prop": "disabled", "expected": false }
        },
        {
          "id": "post-log-updated",
          "text": "Pasek #log-publikacji wyświetla \"Wpis gotowy do udostępnienia\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#log-publikacji", "mode": "textEquals", "expected": "Wpis gotowy do udostępnienia" }
        },
        {
          "id": "no-classic-function-ws2",
          "text": "Składnia: użyto wyłącznie funkcji strzałkowych (bez słowa function)",
          "type": "not-contains",
          "pattern": "function "
        },
        {
          "id": "no-innerhtml-ws2",
          "text": "Bezpieczeństwo: rozwiązanie nie używa innerHTML",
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
<span class="deep-dive-title">🔬 Pod maską: Hoisting, skrócony return i różnice między function a () => {}</span>
<span class="deep-dive-badge">ECMASCRIPT</span>
</summary>
<div class="deep-dive-content">

Funkcja strzałkowa różni się od klasycznej deklaracji `function` nie tylko krótszym zapisem. Trzy detale specyfikacji ECMAScript mają realny wpływ na to, jak działa Twój kod.

### Hoisting i Temporal Dead Zone (TDZ)

Zanim silnik uruchomi pierwszą linię skryptu, skanuje nazwy zmiennych i funkcji w bieżącym zakresie:
- Klasyczne `function powitaj() {}` jest inicjalizowane od razu w tej fazie (tzw. **hoisting**), więc możesz je wywołać nawet linię wyżej przed definicją.
- Funkcja zapisana w `const` podlega tym samym zasadom co każda stała: od początku bloku aż do linii definicji znajduje się w strefie **TDZ** (Temporal Dead Zone). Próba wywołania jej wcześniej kończy się błędem **_`ReferenceError`_**.

```javascript
powitaj(); // Działa (hoisting deklaracji function)
function powitaj() {
  console.log("Cześć");
}

pozegnaj(); // Błąd ReferenceError: Cannot access 'pozegnaj' before initialization
const pozegnaj = () => {
  console.log("Na razie");
};
```

### Skrócony zwrot (implicit <code>return</code>) i pułapka z obiektem

Gdy ciało funkcji strzałkowej składa się z jednego wyrażenia, możesz pominąć klamry `{}` oraz słowo `return`. Wynik wyrażenia wraca wtedy automatycznie:

```javascript
const podwoj = (x) => x * 2;
```

Jeśli jednak spróbujesz w ten sposób zwrócić obiekt `const punkt = (x, y) => { x, y };`, parser potraktuje klamry `{ ... }` jako blok instrukcji, a funkcja zwróci **_`undefined`_**. Aby zwrócić obiekt w skróconym zapisie, owiń go w nawiasy okrągłe:

```javascript
const punkt = (x, y) => ({ x, y });
```

### Czego nie ma funkcja strzałkowa

- **Własnego `this`:** klasyczna funkcja wyznacza `this` zależnie od tego, *jak* została wywołana (przez co w callbackach łatwo zgubić kontekst). Funkcja strzałkowa dziedziczy `this` z otaczającego zakresu tak samo jak zwykłą zmienną.
- **Konstruktora `new`:** funkcji strzałkowej nie wywołasz z operatorem `new` (dostaniesz **_`TypeError`_**). Dzięki brakowi obiektu `.prototype` zużywa też nieco mniej pamięci przy dużej liczbie callbacków.
- **Obiektu `arguments`:** zamiast niego w nowoczesnym JS używa się parametru resztowego `(...args) => { ... }`, który zbiera argumenty w zwykłą tablicę.

</div>
</details>

---

### <span class="header-koala"><span>🦾</span><span>🐨</span><span>🦾</span></span> Co masz wynieść z tej lekcji:

- **Funkcja jako wartość**: możesz ją zapisać w `const`, skopiować do innej zmiennej albo przekazać jako argument do kolejnej funkcji.
- **Składnia strzałkowa `() => {}`**: zastępuje rozwlekłe `function() {}`; zapisuj parametry w nawiasach `(a, b) => { ... }`, a logikę w klamrach.
- **Referencja `fn` kontra wywołanie `fn()`**: sama nazwa to przepis, a nawiasy uruchamiają kod od razu, więc przekazując funkcję na później, nie dopisuj `()`.
- **Funkcja zwrotna (callback)**: funkcja przekazana jako argument; to funkcja nadrzędna decyduje, kiedy dopisze nawiasy i ją uruchomi.
