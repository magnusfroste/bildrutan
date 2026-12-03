# Bildrutan – koncept

**Mål (en sak):** eleven ska kunna tre kompositionsgrepp och kunna använda dem medvetet: tredjedelslinjerna, symmetri och horisontens läge (samt luft i blickriktningen och balans).

**Målgrupp:** bild åk 7–9 (13–15 år). Katalogen har bara tre apper i Kreativt × 7–9.

**Kärnmekanik (touch först):** eleven är fotograf. I en bildruta ritas himmel, mark, sol, Kotten (och i nivå 3 ett träd). Kotten dras i sidled med fingret, horisonten dras upp och ned. Ett rutnät visar tredjedelslinjerna. Tryck på **Ta bild** så bedöms kompositionen mot uppgiften; rätt bild hamnar i elevens bildserie.

**Nivåer:** 1 tredjedelslinjerna (vänster/höger/mitten/kanten med luft i blickriktningen), 2 horisonten (låg, hög, mitten, mycket mark, mycket himmel), 3 båda samtidigt plus balans mot trädet.

**5-minuterssession:** 15 uppgifter, en stjärna per uppgift som klarats på första försöket.

**Belöning barnet kan berätta om:** en bildserie med 15 bilder som visas som kontaktkarta på slutskärmen.

**Vad barnet lär:** att tredjedelslinjer, symmetri, horisontläge och luft i blickriktningen är val man gör medvetet, och att de ändrar bildens känsla.

**Lgr22:** BL.7-9.2.1 ”Former, färger och bildkompositioner samt deras betydelsebärande egenskaper och hur dessa kan användas i bildskapande arbete.” (ordagrant)

**Varför det funkar på iPad:** hela ytan är spelplanen, två fingergester (dra motiv, dra horisont), inga menyer, allt ryms utan scroll; snäpp till tredjedelslinjerna gör att små fingrar träffar.

## Testplan (mätbara krav)
1. Spelbar med bara fingrar: dra Kotten och horisonten med `Input.dispatchTouchEvent`, tryck Ta bild.
2. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i 1024×768, 768×1024, 390×844, 1440×900.
3. Svensk text i elevens nivå, "du", å ä ö.
4. Återkoppling + nytt försök: fel kostar ingen stjärna, ledtråd vid första felet, streckat mål vid andra.
5. Ingen inloggning, reklam eller länkar ut; ingen talsyntes – 67 förinspelade mp3.
6. Korrekt fakta: tredjedelsregeln, symmetri, låg/hög horisont, luft i blickriktningen, balans.
