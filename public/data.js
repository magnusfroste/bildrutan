/* data.js – Bildrutan. Komposition och bildspråk, bild åk 7–9 (Lgr22 BL.7-9.2.1).
   Alla meningar som appen säger finns här, så generate.py kan samla dem. */
window.BD = {
  FRASER: {
    start: 'Bildrutan. Du är fotograf. Flytta Kotten och horisonten tills bilden stämmer med uppgiften, och tryck sedan på Ta bild.',
    taBild: 'Ta bild',
    rutnat: 'Rutnät',
    ratt: 'Snyggt! Bilden stämmer.',
    niva1: 'Nivå 1: tredjedelslinjerna. Dela bilden i tre delar på bredden och ställ Kotten på en linje.',
    niva2: 'Nivå 2: horisonten. Dra horisonten upp eller ned och bestäm hur mycket himmel och mark bilden ska ha.',
    niva3: 'Nivå 3: hela bilden. Nu gäller både Kottens plats och horisonten.',
    slut: 'Alla nivåer är klara! Du har byggt en bildserie med femton bilder.',
    slutNara: 'Alla nivåer är klara!',
    igen: 'Spela igen'
  },
  nivaer: [
    {
      namn: 'Tredjedelslinjerna',
      intro: 'Nivå 1: tredjedelslinjerna. Dela bilden i tre delar på bredden och ställ Kotten på en linje.',
      fel1: 'Inte riktigt. Läs uppgiften en gång till och titta var tredjedelslinjerna går.',
      fel2: 'Titta på det streckade märket: där ska Kotten stå.',
      uppgifter: [
        {
          q: 'Sätt Kotten på den vänstra tredjedelslinjen.',
          mal: { kx: [1 / 3], hy: null },
          bra: 'Rätt! Den vänstra tredjedelslinjen delar bilden så att en tredjedel ligger till vänster.',
          fel1: 'Kotten står inte på den vänstra tredjedelslinjen. Linjen ligger en tredjedel in från vänsterkanten.',
          fel2: 'Där det streckade märket är ska Kotten stå – en tredjedel in från vänster.'
        },
        {
          q: 'Sätt Kotten på den högra tredjedelslinjen.',
          mal: { kx: [2 / 3], hy: null },
          bra: 'Rätt! Den högra tredjedelslinjen ligger två tredjedelar in i bilden.',
          fel1: 'Kotten står inte på den högra tredjedelslinjen. Den ligger två tredjedelar in från vänster.',
          fel2: 'Där det streckade märket är ska Kotten stå – två tredjedelar in från vänster.'
        },
        {
          q: 'Sätt Kotten i mitten. Symmetri känns lugn.',
          mal: { kx: [0.5], hy: null },
          bra: 'Rätt! En bild där motivet står exakt i mitten kallas symmetrisk, och den känns lugn och högtidlig.',
          fel1: 'Kotten står inte i mitten. Mittenlinjen ligger precis i bildens mitt.',
          fel2: 'Där det streckade märket är ska Kotten stå – i bildens mitt.'
        },
        {
          q: 'Sätt Kotten långt till vänster, så att blicken får plats framför henne.',
          mal: { kx: [0.15], hy: null },
          bra: 'Rätt! När motivet står långt ut i kanten och tittar in i bilden får blicken plats. Det kallas luft i blickriktningen.',
          fel1: 'Kotten står för långt in i bilden. Ställ henne nära vänsterkanten så att det blir plats framför henne.',
          fel2: 'Där det streckade märket är ska Kotten stå – nära vänsterkanten.'
        },
        {
          q: 'Sätt Kotten långt till höger.',
          mal: { kx: [0.85], hy: null },
          bra: 'Rätt! Nu står Kotten nära högerkanten, och bilden får en annan rytm än när hon står i mitten.',
          fel1: 'Kotten står inte nära högerkanten. Dra henne längre till höger.',
          fel2: 'Där det streckade märket är ska Kotten stå – nära högerkanten.'
        }
      ]
    },
    {
      namn: 'Horisonten',
      intro: 'Nivå 2: horisonten. Dra horisonten upp eller ned och bestäm hur mycket himmel och mark bilden ska ha.',
      fel1: 'Inte riktigt. Dra i horisonten och läs uppgiften en gång till.',
      fel2: 'Titta på det streckade märket: där ska horisonten ligga.',
      uppgifter: [
        {
          q: 'Låt himlen ta två tredjedelar av bilden. Sätt horisonten lågt.',
          mal: { kx: null, hy: [2 / 3] },
          bra: 'Rätt! Låg horisont ger stor himmel. Det används ofta när himlen eller vädret är det viktiga i bilden.',
          fel1: 'Horisonten ligger för högt. Dra den nedåt så att himlen blir större än marken.',
          fel2: 'Där det streckade märket är ska horisonten ligga – lågt i bilden.'
        },
        {
          q: 'Låt marken ta två tredjedelar. Sätt horisonten högt.',
          mal: { kx: null, hy: [1 / 3] },
          bra: 'Rätt! Hög horisont ger mycket mark och en vidsträckt känsla.',
          fel1: 'Horisonten ligger för lågt. Dra den uppåt så att marken blir större än himlen.',
          fel2: 'Där det streckade märket är ska horisonten ligga – högt i bilden.'
        },
        {
          q: 'Sätt horisonten mitt i bilden.',
          mal: { kx: null, hy: [0.5] },
          bra: 'Rätt! En horisont mitt i bilden delar den i två lika stora halvor.',
          fel1: 'Horisonten ligger inte mitt i bilden. Dra den till mittenlinjen.',
          fel2: 'Där det streckade märket är ska horisonten ligga – mitt i bilden.'
        },
        {
          q: 'Sätt horisonten riktigt högt upp – då syns mycket mark.',
          mal: { kx: null, hy: [0.25] },
          bra: 'Rätt! Med horisonten högt uppe dominerar marken, och bilden känns öppen och rymlig.',
          fel1: 'Horisonten ligger för långt ned. Dra den nästan högst upp i bilden.',
          fel2: 'Där det streckade märket är ska horisonten ligga – högt uppe.'
        },
        {
          q: 'Sätt horisonten riktigt långt ned – då syns mycket himmel.',
          mal: { kx: null, hy: [0.75] },
          bra: 'Rätt! Med horisonten långt ned blir himlen bildens största yta.',
          fel1: 'Horisonten ligger för högt. Dra den nästan längst ned i bilden.',
          fel2: 'Där det streckade märket är ska horisonten ligga – långt ned.'
        }
      ]
    },
    {
      namn: 'Hela bilden',
      intro: 'Nivå 3: hela bilden. Nu gäller både Kottens plats och horisonten.',
      fel1: 'Inte riktigt. Både Kottens plats och horisonten räknas nu.',
      fel2: 'Titta på de streckade märkena: där ska Kotten stå och där ska horisonten ligga.',
      uppgifter: [
        {
          q: 'Sätt Kotten på vänster tredjedel och horisonten lågt.',
          mal: { kx: [1 / 3], hy: [2 / 3] },
          bra: 'Rätt! Kotten på en tredjedelslinje och en låg horisont – en klassisk landskapsbild.',
          fel1: 'Antingen står Kotten fel eller ligger horisonten fel. Båda ska stämma.',
          fel2: 'De streckade märkena visar var Kotten ska stå och var horisonten ska ligga.'
        },
        {
          q: 'Sätt Kotten på höger tredjedel och horisonten högt.',
          mal: { kx: [2 / 3], hy: [1 / 3] },
          bra: 'Rätt! Mycket mark under en hög horisont, och Kotten på den högra tredjedelslinjen.',
          fel1: 'Antingen står Kotten fel eller ligger horisonten fel. Båda ska stämma.',
          fel2: 'De streckade märkena visar var Kotten ska stå och var horisonten ska ligga.'
        },
        {
          q: 'Sätt Kotten i mitten och horisonten i mitten – en lugn, symmetrisk bild.',
          mal: { kx: [0.5], hy: [0.5] },
          bra: 'Rätt! Symmetri i båda riktningarna ger den lugnaste bilden av alla.',
          fel1: 'Antingen står Kotten fel eller ligger horisonten fel. Båda ska vara i mitten.',
          fel2: 'De streckade märkena visar mitten av bilden – både på bredden och på höjden.'
        },
        {
          q: 'Sätt Kotten på vänster tredjedel och horisonten på den övre tredjedelslinjen.',
          mal: { kx: [1 / 3], hy: [1 / 3] },
          bra: 'Rätt! Två tredjedelslinjer möts – det är en av bildens starkaste punkter.',
          fel1: 'Antingen står Kotten fel eller ligger horisonten fel. Båda ska ligga på en tredjedelslinje.',
          fel2: 'De streckade märkena visar var Kotten ska stå och var horisonten ska ligga.'
        },
        {
          q: 'Trädet står till vänster. Sätt Kotten på höger tredjedel och horisonten lågt, så att bilden balanserar.',
          mal: { kx: [2 / 3], hy: [2 / 3] },
          bra: 'Rätt! Trädet till vänster och Kotten till höger väger upp varandra. Det kallas balans i bilden.',
          fel1: 'Antingen står Kotten fel eller ligger horisonten fel. Trädet står till vänster, så Kotten ska stå till höger.',
          fel2: 'De streckade märkena visar var Kotten ska stå och var horisonten ska ligga.'
        }
      ]
    }
  ]
};
