# Planowanie zmian i pomysłów — kurs JavaScript

## Moduł 0 — późniejsze lekcje (po wprowadzeniu funkcji, `addEventListener`, `querySelectorAll`, `forEach`)

### Pomysł na warsztat: interaktywna sekcja FAQ (`<details>` / `<summary>`)
- **Gdzie pasuje:** `Zdarzenia i addEventListener w drzewie DOM` (wersja na 2–3 konkretne sekcje) lub `Synteza - querySelectorAll, forEach i addEventListener` (pełna wersja na kolekcji).
- **Mechanika:**
  - Otwarcie jednego `<details>` (zdarzenie `toggle` lub `click` + `if / else`) automatycznie zamyka pozostałe otwarte sekcje (`inne.open = false`).
  - Po otwarciu konkretnego `<details>` skrypt dodaje mu klasę oznaczającą, że użytkownik już zajrzał do tej odpowiedzi (np. `przeczytane`), z widocznym stylem w CSS (np. znacznik „Przeczytane” albo zmiana obramowania).
  - Licznik przeczytanych pytań aktualizowany w `let` i wypisywany przez `textContent`.
  - Przycisk przełączający tryb widoku (np. kompaktowy / wyróżniony / ciemny) jako naturalne, żywe zastosowanie `classList.toggle()`.
