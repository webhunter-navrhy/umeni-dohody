# Umění dohody – koncept návrhu (27. 11. 2026)

Prodejní web veřejného třídenního tréninku vyjednávání (doc. Ondřej Vojáček). Sesterský web ondrejvojacek.cz staví jiný fork („Kdo sedí u stolu“, Hedvig Letters Serif) → tady jiný nápad, jiné písmo, jiná skladba.

## Tři koncepty

1. **Tah a protitah** (metafora: jednání = výměna tahů). Návštěvník je váhající protistrana. Každá sekce začíná jeho námitkou („Na tři dny nemám čas.“, „Kdo to vede?“) a web odpovídá fakty z tréninku. Navigace je seznam námitek, které se při čtení odškrtávají („zodpovězeno 4 ze 7“). Signature: jedno hratelné kolo simulace, kde vy odpovídáte nákupčímu.
2. **Tři kola** (metafora: trénink jako tři jednací kola s pauzami). Web je časová osa Den 1 → týden → Den 2 → 6 týdnů praxe → Den 3 a obsah se věší na ni. Poctivé, ale stejné jako každý web o kurzu: časová osa se líp hodí jako jedna sekce.
3. **Kotva** (metafora: první číslo na stole určuje celé jednání). Hero s obří kotvou „44 000 Kč“, web vysvětluje, proč se to vyplatí. Riskantní: cena jako hlavní motiv kurzu, který učí neustupovat, působí jako slevový leták.

**Volba: 1 – Tah a protitah.** Je to přesně to, co trénink učí (námitka → otázka → odpověď), nese navigaci a umožňuje poctivou hratelnou ukázku. Koncepty 2 a 3 přežívají jako sekce (Průběh = proporční osa, Termíny = cena jako jasné číslo, ne kotva).

## Vizuál

- Teplý papír #f2ebdf, inkoust #15232b, petrolej loga/původního webu #0e5c80 jen ve 2 blocích (simulace, patička), cihlová #c2412d jen na tlačítka (navazuje na červené tlačítko „Registrovat“).
- **Cinzel 400** (římská kapitála, sedí k písmu loga Váš Vyjednavač) na nadpisy a velká čísla. **Albert Sans** na text a námitky (300, velké, v uvozovkách – hlas protistrany). Háčky test OK.
- Fotky jen ze skutečných tréninků (sál s trámy, simulace ve dvojicích), velké, ≥45 % plochy.
- Logo vlevo v hlavičce (vektor z původního PNG, nepřekreslované).

## Skladba sekcí (námitka → odpověď)

1. **Hero** – H1 „Vyjednávejte jako špičky z Harvardu, FBI a Yale“, podtitul, CTA Termíny a přihláška + Zkusit si jedno kolo, velká fotka ze sálu, řádek faktů 3 dny · 6–10 lidí · 3–4 simulace denně · 44 000 Kč.
2. „Kurzů vyjednávání už jsem pár absolvoval.“ → **Co si odnesete** (4 body z původního webu, typograficky) + skutečná citace Digiteq („už několikerý kurz…“) + fotka simulace.
3. „Co přesně se tam budeme učit?“ → **Osnova**: Spojíme tři věci, 3 bloky v záložkách s celým zněním (12 + 13 + 4 body).
4. **Signature (petrolej):** „Teorie je hezká. Jak to vypadá u stolu?“ → **Zkuste si jedno kolo**: nákupčí zahraje kotvu, svěrák a hotovou věc (fait accompli), vy volíte odpověď, „cena na stole“ se mění a zápis z jednání ukáže, které téma osnovy jste právě zažili. Poctivě označeno jako zjednodušená ukázka; na tréninku 3–4 simulace denně s rozborem.
5. „Na tři dny nemám čas.“ → **Průběh**: proporční osa Den 1 · týden · Den 2 · ~6 týdnů v praxi · Den 3 (text z poznámky původního webu).
6. „Je to vůbec pro mě?“ → **Pro koho** (návrh textu odvozený z referencí, ke schválení) + skutečná citace Havelka „pro zkušené i začínající“.
7. „Kdo to vlastně vede?“ → **Lektor**: velká fotka, fakta 14 mld., 10 mld., od 2009, 13 let učí, odkaz na ondrejvojacek.cz.
8. „Bude to fungovat i u nás?“ → **Reference** (Patrik Nový, Lagardère, Digiteq – doslovně se zdrojem) + pruh 15 log klientů.
9. „Kolik to stojí a kdy?“ → **Termíny a přihláška**: 2 karty termínů s jasným štítkem „ukázka – termíny 2027 doplníme“, cena, kapacita, místo, demo přihláška.
10. **Časté otázky** – jen z faktů původního webu (kapacita, proč pauza 6 týdnů, místo, platba, firemní trénink na míru).
11. „Nejste si jistí, že je kurz pro vás?“ → **Kontakt** (text z původního webu) + patička (petrolej).

## Signature moment

Hratelné kolo vyjednávání – funkční, ne dekorace: 3 tahy protistrany × 3 odpovědi, okamžitá zpětná vazba s odkazem na bod osnovy, živá cena na stole a zápis z jednání, výsledek „ubránili jste x z 3 tahů“, restart. Funguje klávesnicí, aria-live, bez JS se zobrazí jen popis a odkaz na termíny. Čísla jsou smyšlená a je to napsané.

## Navigace = tahy

Hlavička: logo · Co se naučíte · Osnova · Zkuste si kolo · Průběh · Lektor · Termíny · [Přihláška]. Tlačítko „Vaše otázky“ otevře panel se všemi námitkami jako odkazy; přečtené sekce se odškrtávají (IntersectionObserver) – na mobilu je to celé menu.
