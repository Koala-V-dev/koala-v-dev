# Inżynieria społeczna, phishing i Cyber Kill Chain

Większość realnych włamań nie zaczyna się od przełamania serwera, lecz od jednego kliknięcia pod presją czasu. Zanim malware dotknie dysku, atakujący musi przekonać człowieka, by sam otworzył drzwi.

Przeklikaj poniższą animację: najpierw rozłóż fałszywy link **od prawej do lewej**, a potem sprawdź na zaporze sieciowej, jak serwer **C2** omija blokadę ruchu przychodzącego:

<data-cyber-viz mode="url-c2-flow"></data-cyber-viz>

> [!IMPORTANT]
> O tożsamości serwera decyduje wyłącznie **domena główna** tuż przed pierwszym pojedynczym ukośnikiem `/`. Kłódka HTTPS oznacza jedynie szyfrowany tunel — także prosto do oszusta.

### 🎭 Atak homograficzny (Punycode)

Gdy atakujący zastąpi łacińskie `a` cyrylickim `а`, oko ludzkie nie widzi różnicy, ale przeglądarka tłumaczy adres na kod **Punycode** (`xn--`):

| Co widzi człowiek | Co widzi komputer (Punycode) | Ocena |
| :--- | :--- | :--- |
| `bank-polski.pl` (łacińskie `a`) | `bank-polski.pl` | **Domena standardowa** |
| `bаnk-polski.pl` (cyrylica `а`) | `xn--bnk-polski-7la.pl` | **_Atak homograficzny_** |

<data-tabs>
  <tabs>
    <b>1. Rozbij 3 linki</b>
    <b>2. Sprawdź odpowiedzi</b>
  </tabs>
  <div>

Wskaż prawdziwą domenę główną metodą od prawej do lewej:
1. `https://poczta-polska.pl.odbior-paczki.info/sledzenie`
2. `https://konto-klienta.top/bank-polski.pl/logowanie`
3. `https://xn--paypl-3qa.com/auth`

  </div>
  <div>

1. `odbior-paczki.info` (`poczta-polska.pl` to tylko subdomena).
2. `konto-klienta.top` (`bank-polski.pl` ukryto w ścieżce za `/`).
3. `xn--paypl-3qa.com` (atak homograficzny Punycode).

  </div>
</data-tabs>

---

## ✉️ Papierowa koperta a stempel pocztowy

Pole `From` w e-mailu jest jak adres napisany długopisem na kopercie — może go podrobić każdy. Klikaj kolejne linie w rentgenie nagłówków poniżej, aby odróżnić kopertę od stempla pocztowego (`Return-Path` i `spf=fail`):

<data-cyber-viz mode="email-envelope"></data-cyber-viz>

> [!WARNING]
> W prawdziwych nagłówkach obok `spf` pojawiają się też wpisy `dkim` i `dmarc`. Wynik **_fail_** przy którymkolwiek z nich oznacza, że serwer nadawcy nie jest uprawniony do wysyłania poczty tej firmy.

---

## 🧠 Cztery dźwignie psychologii i kanały ataku

**Inżynieria społeczna** wyłącza chłodną analizę za pomocą czterech dźwigni: **Pilności** („masz 15 minut!”), **Autorytetu** („tu prezes”), **Strachu** („zaciągnięty kredyt”) oraz **Ciekawości i chciwości** („lista premii”).

<data-gate>
  <data-connection-matcher title="Dopasuj przynętę do kanału ataku i dźwigni psychologicznej">
    <item left="SMS: paczka wraca za 2h, dopłać 1,50 zł pod linkiem" right="Smishing wykorzystujący pilność"></item>
    <item left="Telefon rzekomego analityka banku o kradzieży pieniędzy" right="Vishing wykorzystujący strach"></item>
    <item left="E-mail z nazwiskiem Twojego szefa i prośbą o pilny przelew" right="Spear phishing wykorzystujący autorytet"></item>
    <item left="PDF z samym kodem QR do potwierdzenia logowania dwuskładnikowego (2FA)" right="Quishing omijający filtry linków"></item>
    <item left="Masowy e-mail Lista_podwyzek_2026.zip do całej firmy" right="Phishing wykorzystujący ciekawość i chciwość"></item>
  </data-connection-matcher>
</data-gate>

---

## ⛓️ Siedem faz Cyber Kill Chain

_**Cyber Kill Chain**_ spina cały atak w 7 ogniw (od rozpoznania po kradzież danych). Kliknij **dowolne ogniwo** w animacji poniżej, aby wdrożyć obronę i zobaczyć, co dzieje się z resztą łańcucha:

<data-cyber-viz mode="kill-chain-sim"></data-cyber-viz>

> [!TIP]
> Zasada łańcucha działa na korzyść obrońcy: **przerwanie jednego ogniwa** zatrzymuje całe włamanie.

---

<details class="deep-dive">
<summary>
<span class="deep-dive-title">🔬 Pod maską: Triada SPF + DKIM + DMARC Alignment, BEC oraz Jitter w komunikacji C2</span>
<span class="deep-dive-badge">THREAT INTELLIGENCE</span>
</summary>
<div class="deep-dive-content">

<h4>1. Dlaczego samo SPF nie wystarcza: pełna triada SPF + DKIM + DMARC</h4>
W protokole SMTP istnieją dwa zupełnie osobne adresy nadawcy: techniczny adres koperty (`MAIL FROM` / `Return-Path`) oraz nagłówek widoczny dla człowieka (`From:`).
- **SPF** sprawdza wyłącznie, czy adres IP serwera nadawczego ma prawo wysyłać w imieniu domeny z `Return-Path`. Atakujący może więc ustawić własną domenę w `Return-Path` (uzyskując `spf=pass`!), a jednocześnie wpisać `From: ceo@bank-polski.pl`.
- **DKIM** dokleja podpis kryptograficzny (RSA/Ed25519) nad kluczowymi nagłówkami i treścią listu, weryfikowany kluczem publicznym z DNS domeny nadawcy.
- **DMARC** rozwiązuje problem rozbieżności dzięki mechanizmowi **Alignment (wyrównania domen)**: wymaga, aby domena z widocznego pola `From:` zgadzała się z domeną zweryfikowaną przez SPF lub DKIM, a w razie niezgodności nakazuje odbiorcy odrzucenie wiadomości (`p=reject`).

<h4>2. Atak BEC (Business Email Compromise) — gdy kryptografia zawodzi</h4>
Jeśli napastnik wcześniej wykradł sesję lub hasło do realnej skrzynki kontrahenta, wysyła fałszywą fakturę z prawdziwego serwera. Wtedy **SPF, DKIM i DMARC zwracają 100% `PASS`**. Żaden algorytm kryptograficzny nie wykryje kłamstwa w treści — barierą musi być kontrola poza pasmem (*out-of-band verification*): telefon na numer znany z umowy przed zmianą rachunku bankowego.

<h4>3. Jak analitycy SOC wykrywają C2 i czym jest Beacon Jitter</h4>
Prosty malware łączący się z serwerem C2 dokładnie co `60.0 s` zostawia w logach sieciowych idealny grzebień czasowy, łatwy do wykrycia analizą statystyczną (niska wariancja odstępów czasu między pakietami). Dlatego zaawansowane frameworki C2 wprowadzają **Jitter** (np. interwał `60 s ± 35%`), losując czas każdego kolejnego połączenia w przedziale `39–81 s`, oraz ukrywają komendy w parametrach legalnych zapytań HTTPS lub rekordach DNS (*DNS Tunneling*).

</div>
</details>

---

### <span class="header-koala"><span>🦾</span><span>🐨</span><span>🦾</span></span> Co masz wynieść z tej lekcji:

- **URL od prawej do lewej:** o właścicielu decyduje domena przed pierwszym `/`, a kłódka HTTPS nie weryfikuje uczciwości.
- **Nagłówki e-mail:** nie ufaj `From` — sprawdzaj `Return-Path`, `Reply-To` i `spf=pass`.
- **Cztery dźwignie:** pilność, autorytet, strach i chciwość to sygnał, by przerwać i zweryfikować prośbę innym kanałem.
- **Cyber Kill Chain i C2:** malware łączy się wychodząco jak walkie-talkie, a przerwanie jednego ogniwa zatrzymuje cały atak.

<data-gate>
  <data-sortable-list title="Ułóż 7 zdarzeń w kolejności faz Cyber Kill Chain">
    <item data-correct="4">Eksploatacja: pracownik uruchamia złośliwe makro w załączniku</item>
    <item data-correct="1">Rozpoznanie: atakujący zbiera listę pracowników księgowości</item>
    <item data-correct="6">C2: zainfekowany laptop cyklicznie łączy się z serwerem po rozkazy</item>
    <item data-correct="2">Uzbrojenie: napastnik tworzy Faktura.docm z ukrytym trojanem</item>
    <item data-correct="7">Działania na celu: kradzież bazy klientów i szyfrowanie dysków</item>
    <item data-correct="3">Dostarczenie: celowany e-mail trafia do skrzynki księgowej</item>
    <item data-correct="5">Instalacja: malware dopisuje klucz autostartu na dysku</item>
  </data-sortable-list>
</data-gate>

---

## 🛡️ Poligon: Cyber Wyzwanie (Sandbox)

Przeanalizuj 4 artefakty z realnego incydentu phishingowego, wskaż prawdziwą domenę linku oraz serwer C2 i wybierz dokładnie 3 akcje skutecznie przerywające łańcuch ataku.

<data-malware-sandbox scenario="m0-l4"></data-malware-sandbox>
