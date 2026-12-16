# Mozgásműhely

Alsós testnevelési bemelegítő blokk, nyolc saját készítésű, pálcikaemberes mozgásvázlattal. Belépés nélkül használható, kamera és mikrofon nélkül.

A két ortografikus nézet ugyanabból a térbeli ízületi koordinátahalmazból készül. A végtagok külön színnel, oldalnézetben a távolabbi oldal halványabban jelenik meg. Az animáció egyszerűsített mozgásvázlat, nem mozgáselemzés és nem helyettesíti a pedagógus bemutatását. A térdhelyzet kéttagú inverz kinematikával készül; a comb és a lábszár hossza a fázisok között állandó.

Gyakorlatválasztás, két nézet vagy egy nagy nézet, három animációs tempó, szüneteltetés és fáziscsúszka. A tanári terv átrendezhető, egyes elemek kikapcsolhatók, az időtartam 15/20/30/40/60 másodperc. Az átállás 0/5/10 másodperc. A terv helyi localStorage-ban marad, sérült adatoknál az alapsor töltődik be. Az alapsor 5:05, amely elé 5 másodperc felkészülés kerül: összesen 5:10. Az animációs tempó nem változtatja az időzítő másodperceit.

Az időzítőnek felkészülési, gyakorlási, átállási és befejezett állapota van. Lapváltáskor a futó sor és az animáció szünetel. Csökkentett mozgást kérő eszközbeállításnál a bemutató állóképpel indul. Kivetítőnézet, böngésző által engedélyezett teljes képernyő és nyomtatható gyakorlatsor is elérhető.

Pedagógiai alapelvek és ötletek: ACT Government, Kids at Play Active Play (https://www.act.gov.au/act-government/campaigns/kids-at-play-active-play/keeping-children-active/for-educators-activity-sessions-for-fundamental-movement-skills), valamint NHS, How to warm up before exercising (https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/). Az időbeosztás és az alkalmazás nem hivatalos alsós gyakorlatsor; a pedagógus a csoporthoz és az órai terheléshez igazítja. Források és végrehajtási szempontok az alkalmazáson belül is szerepelnek.

Nincs buildlépés. Logikai ellenőrzés a repository gyökeréből: `node --test ai-kepzes/bemelegites/core.test.js`. Ellenőrzi a felkészülés/átállás időszámítását, az üres és egygyakorlatos tervet, a tárolt terv validálását, valamint 800 póz véges koordinátáit és állandó lábszegmenshosszait. Böngészőben ellenőrzött: gyakorlatválasztás, fáziscsúszka, nézetváltás, sorrendmódosítás, időtartam, felkészülésből gyakorlatba váltás, szüneteltetés és következő gyakorlat.
