# Bloki w treści artykułu

Pełny przykład znajdziesz we [wpisie o audycie SEO](../src/content/blog/pl/audyt-seo-checklista.md). Bloki działają też w Markdownie [usług](../src/content/pages/pl/uslugi/seo-techniczne/dane-strukturalne.md) i [case studies](../src/content/case-studies/pl/p-002.md).

Zostaw pustą linię między znacznikami HTML a tekstem w Markdownie. Ścieżki do zdjęć są względne wobec pliku artykułu, a adresy stron wskazują właściwą wersję językową.

## FAQ, tagi i autor wpisu

Pytania i tagi wpisz na początku pliku, między liniami `---`, obok tytułu i daty.

```yaml
faq:
  - q: "Od czego zacząć audyt?"
    a: "Wybierz strony, które przynoszą najwięcej zapytań lub zamówień."
tags: [Audyt SEO, SEO techniczne]
```

Szablon dodaje pytania do spisu treści jako jedną sekcję, generuje dane FAQPage i wyświetla tagi pod akordeonem. Jeśli pominiesz `faq`, sekcja zniknie. Zamiast `q` i `a` możesz podać `id` pytania ze wspólnej bazy `src/data/faq.json` (w Nexusie: Treści → Pytania FAQ). Pytanie bez wersji w języku strony się nie wyświetli.

Bio autora znajduje się pod spisem treści w lewej kolumnie. W układzie jednokolumnowym trafia pod tagi na końcu wpisu. Bio, funkcję, zdjęcie i linki autorów edytujesz w Nexusie (**System → Użytkownicy**), a zapisuje je [plik autorów](../src/data/authors.json). We wpisie `author` to identyfikator z tego pliku, a jego brak oznacza właściciela strony. `authorBio` zastępuje bio tylko w danym wpisie. Autorowi bez profilu wpisz w `author` imię i nazwisko.

W nagłówku wpisu udostępnianie i narzędzia AI korzystają z publicznego adresu kanonicznego. Przy sprawdzaniu szkicu lokalnie wybierz „Kopiuj polecenie z artykułem”, żeby przekazać również tekst.

## Cytat i tabela

```md
> Krótki cytat z publikacji.
>
> <cite>Autor, tytuł publikacji</cite>

| Problem | Pierwszy krok |
| --- | --- |
| Błąd 404 | Sprawdź adres w menu. |
| Wolna interakcja | Zmierz INP. |
```

## Galeria

Każde zdjęcie wpisz w osobnej linii. Liczbę kolumn ustawia klasa `columns-2`, `columns-3` albo `columns-4`. Na telefonie galeria ma dwie kolumny. Miniatury są kadrowane do proporcji 4:3.

```md
<div class="photo-gallery columns-3">

![Panel sklepu](../../../assets/images/others/worker.webp)
![Zespół przy pracy](../../../assets/images/me/suit-03.webp)

</div>
```

## Film lub iframe

Najwygodniej dodać go w Nexusie, który zamieni adres filmu na adres odtwarzacza. W `data-src` jest adres iframe, a w linku publiczna strona. Do kliknięcia czytelnik widzi kartę z tytułem i nic nie jest pobierane z zewnętrznego serwisu. Klasa `embed square` daje format 1:1, a `embed vertical` 9:16.

```md
<figure class="embed" data-src="https://www.youtube-nocookie.com/embed/ID_FILMU">
<a href="https://www.youtube.com/watch?v=ID_FILMU">Tytuł filmu</a>
</figure>
```

## Kod

Po trzech grawisach podaj język, np. `html`, `css`, `js`, `ts`, `php`, `json` lub `bash`. Kolory dodaje Astro podczas budowania strony.

````md
```css
.menu { display: grid; }
```
````

## Wyróżniony link PMA

Wpleć fragment frazy w opis tego, co czytelnik znajdzie po kliknięciu.

```md
<aside class="pma">

Zobacz, [jak ograniczyć indeksowanie filtrów](/blog/crawl-budget-duze-sklepy) w sklepie.

</aside>
```

## Komentarz specjalisty lub właściciela

Zdjęcie można pominąć. Podpis i stanowisko są niezależne od autora wpisu.

```md
<aside class="expert">

Przy audycie sklepu sprawdzam na telefonie całą drogę od kategorii do koszyka.

<footer>

![](../../../assets/images/me/suit-03.webp) <span><strong>Radosław Adamczyk</strong>Konsultant SEO</span>

</footer>
</aside>
```

## Wezwanie do działania

Użyj klasy `article-cta` dla niebieskiego tła albo `article-cta dark` dla granatowego. Etykieta w `<small>` jest opcjonalna. Wyróżnij tytuł pogrubieniem i dodaj jeden link w osobnym akapicie.

```md
<aside class="article-cta dark">

<small>Audyt SEO</small>

**Co poprawić w sklepie?**

Sprawdzę, gdzie klienci napotykają przeszkody podczas zakupów.

[Zobacz zakres audytu](/uslugi/audyt/seo)

</aside>
```

## Źródła

Każdy element listy to jeden link. Nazwę wydawcy otocz gwiazdkami, a po niej wpisz tytuł publikacji. Nagłówek drugiego poziomu dodaje źródła do spisu treści. Umieść blok za tekstem wpisu, przed FAQ.

```md
<section class="sources">

## Źródła

1. [*web.dev* Wskaźniki Web Vitals](https://web.dev/articles/vitals?hl=pl)

</section>
```
