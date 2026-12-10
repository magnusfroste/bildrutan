#!/usr/bin/env node
/* verify.cjs – statiska kontroller av Bildrutan. Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const PUB = path.join(__dirname, 'public');
let fel = 0, n = 0;
function ok(namn, villkor) { n++; if (!villkor) { fel++; console.log('FEL:', namn); } }

const sandbox = { window: {}, console };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(PUB, 'data.js'), 'utf8'), sandbox);
const D = sandbox.window.BD;
const app = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
const rosten = fs.readFileSync(path.join(PUB, 'ljud/rosten.js'), 'utf8');
const lines = {};
const lsand = { window: {}, console };
vm.createContext(lsand);
vm.runInContext(fs.readFileSync(path.join(PUB, 'ljud/lines.js'), 'utf8'), lsand);
Object.assign(lines, lsand.window.__ROST);

ok('tre nivåer', D.nivaer.length === 3);
ok('fem uppgifter per nivå', D.nivaer.every((v) => v.uppgifter.length === 5));
const alla = D.nivaer.flatMap((v) => v.uppgifter);
ok('femton uppgifter', alla.length === 15);
ok('unika frågor', new Set(alla.map((u) => u.q)).size === 15);

/* nivå 1 rör bara kx, nivå 2 bara hy, nivå 3 båda */
ok('nivå 1 bara kx', D.nivaer[0].uppgifter.every((u) => u.mal.kx && !u.mal.hy));
ok('nivå 2 bara hy', D.nivaer[1].uppgifter.every((u) => !u.mal.kx && u.mal.hy));
ok('nivå 3 båda', D.nivaer[2].uppgifter.every((u) => u.mal.kx && u.mal.hy));

/* målen ligger innanför bilden och på de snäpp punkter appen kan nå */
const SNAP_KX = [0.15, 1 / 3, 0.5, 2 / 3, 0.85];
const SNAP_HY = [0.25, 1 / 3, 0.5, 2 / 3, 0.75];
const nära = (v, lista) => lista.some((p) => Math.abs(p - v) < 1e-9);
ok('alla kx-mål nåbara med snäpp', alla.every((u) => !u.mal.kx || u.mal.kx.every((t) => t > 0 && t < 1 && nära(t, SNAP_KX))));
ok('alla hy-mål nåbara med snäpp', alla.every((u) => !u.mal.hy || u.mal.hy.every((t) => t > 0 && t < 1 && nära(t, SNAP_HY))));
ok('inget mål är dubbelt i samma uppgift', alla.every((u) => !u.mal.kx || new Set(u.mal.kx).size === u.mal.kx.length));

/* frågan får inte avslöja målets siffra eller ordet "tredjedel" när målet är 0.15/0.85 */
ok('kantuppgifterna säger inte tredjedel', alla.filter((u) => u.mal.kx && u.mal.kx.some((t) => t === 0.15 || t === 0.85)).every((u) => !/tredjedelslinj/.test(u.q)));

/* varje mening appen säger har en fil */
const sägs = new Set([D.FRASER.slut, D.FRASER.slutNara]);
for (const v of D.nivaer) { sägs.add(v.intro); sägs.add(v.fel1); sägs.add(v.fel2); for (const u of v.uppgifter) { sägs.add(u.q); sägs.add(u.bra); sägs.add(u.fel1); sägs.add(u.fel2); } }
ok('alla repliker har mp3 (' + sägs.size + ')', [...sägs].every((t) => lines[t]));
ok('inga extra nycklar i lines.js', Object.keys(lines).length === sägs.size);
ok('varje mp3-fil finns', [...sägs].every((t) => fs.existsSync(path.join(PUB, 'ljud', lines[t] + '.mp3'))));

/* röst och teknik */
ok('ingen talsyntes i appen', !/speechSynthesis/.test(app + html + rosten));
ok('appen frågar __rost', /window\.__rost\b/.test(app));
ok('kotten.js med', /skolappar\.org\/kotten\.js/.test(html));
ok('rätt scriptordning', html.indexOf('ljud/lines.js') < html.indexOf('data.js') && html.indexOf('data.js') < html.indexOf('app.js'));
ok('lang=sv', /<html lang="sv">/.test(html));
ok('viewport-fit=cover', /viewport-fit=cover/.test(html));
ok('kodsnuttens händelser', ['round_start', 'round_done', 'level', 'hint', 'sound_off'].every((e) => app.includes("'" + e + "'")));
ok('Lgr22-citat ordagrant', html.includes('Former, färger och bildkompositioner samt deras betydelsebärande egenskaper och hur dessa kan användas i bildskapande arbete.'));
ok('BL.7-9.2.1 angiven', html.includes('BL.7-9.2.1'));
/* canonical, og:url och delningsbild (appens egen adress och katalogens bild) och länken till katalogsidan är metadata och länkar, inget som laddas */
const DELNING = /(href|content)="https:\/\/(bildrutan|www)\.skolappar\.org\/[^"]*"/g;
ok('ingen extern resurs utom kotten.js', (html.replace(DELNING, '').match(/https?:\/\//g) || []).length === 1);

console.log(`${n} kontroller, ${fel} fel`);
process.exit(fel ? 1 : 0);
