# AI Képzés

Belépés nélküli, statikus tanulói alkalmazások. Nyitóoldal: `/ai-kepzes/`. A tanári főoldal menüjében az AI Képzés mappa az Információk után, a navigáció alján van. A három alkalmazás a teljes gyűjtemény keresőjében is megjelenik.

## Mondatelemző

22 beépített mondat, tanári megoldókulccsal. Szóközzel elválasztott tokenek, 1-től számozva. Egérrel húzás, kattintás, illetve Shift+kattintás vagy billentyűzetes gombaktiválás jelöl ki összefüggő tartományt. Az aláhúzás és a típusrövidítés csak a típus kiválasztása és az Aláhúzás után jelenik meg.

Az ellenőrzés pontos szóhatárt és mondatrésztípust vár a kulcshoz képest. A megoldókulcsot megjelenítő gomb tanulási segítség, nem védett vizsgafelület. A névelők és kötőszók jelölés nélkül maradhatnak. Az összetett névszói-igei állítmány egy több szavas tartomány lehet. Átfedő, egymásba ágyazott mondatrészjelölés nem támogatott; a tanár ezek helyett egyszerűbb mondatot vagy megfelelően megválasztott kulcsot adjon.

Az Excel-minta a felületről tölthető le. Kötelező oszlopok:

| Oszlop | Jelentés |
| --- | --- |
| mondat_id | A mondat saját, egyedi azonosítója |
| mondat | A teljes mondat, minden hozzátartozó sorban ugyanaz |
| kezdet | A mondatrész első szavának sorszáma, 1-től |
| veg | Az utolsó szó sorszáma, beleértve |
| tipus | A Típusok munkalap azonosítója vagy magyar megnevezése |
| magyarazat | Opcionális tanári indoklás |
| megjegyzes | Opcionális, mondatszintű megjegyzés |

A `Mondatok` munkalapot olvassa; ha nincs ilyen, az első munkalapot. XLSX és UTF-8 CSV, legfeljebb 2 MB és 5000 adatsor. Teljes validáció után cseréli a saját bankot; hibás import nem írja felül a meglevőt. A beépített bankot megtartja. A saját bank csak a böngésző localStorage tárolójában van, nem szinkronizálódik a diákok gépeire. Exporttal és importtal vihető át. A böngészőadatok törlése ezt a bankot is törölheti. A teljes bank exportálása után visszaimportálva a beépített mondatok saját másolatai is hozzáadódnak.

A fő típusjelölések az iskolai hagyomány szerint: alany egy vonal, állítmány kettős, tárgy szaggatott, határozó hullámos, jelző pontozott. A határozók típusválasztékában a hagyományos és részletesebb felosztások is szerepelnek. Nyelvtani áttekintés: https://jojegy.hu/magyar-tudastar/mondatelemzes/ . A beépített mondatok és kulcsok saját készítésűek.

## Számolóműhely

1–11 × 1–20 szorzótábla, választható első tényezővel. Egész számok összeadása, kivonása, szorzása vagy vegyesen, választható ±10/20/50/100 operandustartománnyal. A szorzat kiléphet ebből a tartományból. 10/20/30 kérdéses körök, javítás, megoldásmagyarázat, elsőre helyes arány, helyes sorozat, hibás feladatok újragyakorlása. Az utolsó befejezett kör összesítése helyileg tárolódik.

## Molekulaépítő

H, O, C, N, Cl, S atomok, legfeljebb 16 atom. Egyszeres/kettős/hármas kötések, kötésmódosítás, törlés, atommozgatás egérrel és billentyűzettel, 60 lépéses visszavonás. Tizenkét tanulófeladat és szabad építés. A célmolekulák ellenőrzése címkézett gráfegyezést vizsgál, ezért az elhelyezés és az atomok létrehozási sorrendje nem számít. Azonos összegképlet hibás kapcsolódással nem helyes megoldás. Ez egyszerű semleges kovalens molekulák kétdimenziós kötésmodellje, nem kémiai szimuláció: nem vizsgál térbeli szögeket, elektronpárokat, ionokat, reakciókat vagy stabilitást. A kén kötéskorlátja itt két kötés.

## Fejlesztés és ellenőrzés

Nincs buildlépés. Helyben HTTP-kiszolgálóval nyisd meg a repository gyökerét, mert a JavaScript-modulok `file:` URL-ről nem működnek. Tiszta logikai tesztek: `node --test ai-kepzes/tests/core.test.js` a repository gyökeréből. Ellenőrzött felhasználói folyamatok: mondatkijelölés egérrel és Shift-kattintással, ellenőrzés, XLSX-import, hibás import elutasítása, helyi megőrzés, Excel-letöltés, teljes számolási kör, hibák újragyakorlása, értékellenőrzés, molekulaépítés, kötéskorlát, mozgatás és visszavonás. 390 pixeles mobilnézetben nincs vízszintes túlfutás.

SheetJS Community Edition 0.20.3, helyi példány a `vendor/` mappában, Apache-2.0 licenccel. Forrás: https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js . A Google Fonts opcionális; hálózat nélkül rendszerbetűvel működnek a felületek.


## Tanári anyagok és tanulókártyák (2026-12-17)

Az AI Képzés gyűjtemény az Árpád-kori Sites-tananyag külső hivatkozásával, három eredeti DOCX-szel, a Teleki Pál CSV-vel és az abból készített 50 kétoldalas tanulókártyával bővült. A PDF A4-es, 14 oldalas, 7 lapra nyomtatható, hosszú él menti fordítással és 100% méretben. A 87 x 62 mm-es kártyák 2 x 4-es rácsban vannak, a hátoldali oszlopok felcserélve; a vágásjelek legalább 15 mm-re maradnak a lap szélétől. A tanulokartyak/ oldalon külön nyomtatási útmutató és másolható metaprompt érhető el. A CSV-ben szereplő egyetlen LaTeX-mértékegységet a PDF azonos jelentésű 1 mm² alakban jeleníti meg. Az eredeti CSV és DOCX fájlok bájtra változatlanok.

A háttérként itt nem használt Árpád-kori előnézet: A magyarok bejövetele, Képes Krónika, 14. századi ismeretlen miniátor; közkincs. Eredeti Wikimedia Commons-hivatkozás és részletes képforrás az interaktív tananyag Források menüjében.
