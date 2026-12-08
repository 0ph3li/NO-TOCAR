# NO TOCAR — a wildlife recovery house & field school

> ruta 12, km 1637 · puerto iguazú · misiones · argentina
> every day 07.30h – 18.30h · forty people at a time · one rule

Somewhere on Ruta 12, four kilometres before Puerto Iguazú, there is a yellow post and a gate with no sign bigger than a hand. Behind it is a house in the Atlantic forest where animals arrive hurt, seized at the border, hit on the road or raised on biscuits by tourists. They are mended, they get bored of people on purpose, and then somebody drives a crate out at dawn, lifts the door and steps back ten metres.

**NO TOCAR** ("do not touch") is a fictional wildlife recovery house. It is the opposite of a zoo: nobody is there to be looked at, nobody has a name, and the best thing the house does is lose its guests. It is also a **field school**: children from six to twelve come to study animals that are really there, live, from a walkway two metres above the ground. They watch, count, draw and whisper. Nobody strokes anything.

The whole house has one rule, and it is the name. The website keeps it too.

concept, design & code by **ghostly.grl ♥**

---

## contents

- [the rule](#the-rule)
- [the look](#the-look)
- [the pages](#the-pages): [home](#home) · [in care](#in-care) · [today](#today) · [field school](#field-school) · [released](#released) · [visit](#visit)
- [always on](#always-on)
- [easter eggs](#easter-eggs)
- [images](#images)
- [run it](#run-it)
- [structure](#structure)
- [stack](#stack)

---

## the rule

The site behaves like the animals do.

| you | the site |
|---|---|
| move the mouse fast, scroll hard | every animal backs away from you |
| stay still | they step forward again. the ring around the cursor fills while you are quiet |
| click an animal | you get stamped `NO TOCAR.` and the footer adds one to your touch attempts |
| load a page | "please lower your voice." the bars drop from 96 dB to 0, then three panels lift |
| leave the tab | the title changes. they noticed |

Guests have **numbers, not names** (nº 0412 is a jaguar cub). Names are for the ones who stay. And everything runs on **Misiones time**: the clock in the header, the open/closed pill, the programme, the countdown to the next release, the gate.

---

## the look

One world, taken from the posters in `VIBES/`: a flat **RAW yellow** ground, animals as cut-out naturalist drawings sitting on the colour, one black grotesk set huge with **one italic letter per word**, and small red monospace data in the corners like the credits of a programme.

| | |
|---|---|
| ground | yellow `#ffdf0f`, pale yellow `#fff3a0` |
| the forest | green `#1f9a3c`, dark green `#0c3a1b`, neon green `#53e06c` |
| data | red `#e63a24`, monospace, never bigger than a thumbnail |
| cards | pink `#f58ab0`, orange `#ff6a47`, blue `#4f93d8`, green |
| type | Familjen Grotesk (everything), DM Mono (data), Reenie Beanie (the signature) |
| shapes | circles, arches and leaf corners cut into the photos, pills, the round `NT` stamp |

Drawings are always transparent cut-outs. Photographs are always real and always cut into a shape. There is no texture, no grain and no gradient on the grounds.

---

## the pages

### home

`index.html`

| # | screen | ref in `VIBES/` |
|---|---|---|
| 01 | hero: giant NO / TOCAR behind the jaguar, small red data | KINO tiger poster, RAW crocodiles |
| 02 | house rules: pinned. NO stays, the word after it rolls, circles and type on an arc | frog poster |
| 03 | programme of the day, with the live "now" row | Mercat de Música "Dc14" |
| 04 | in care: colour cards with shaped photos, on the forest | Misiones cards |
| 05 | field school | PERIQUITO |
| 06 | released: one toucan cut across three offset panels, and "4,212 gone." | POSITIVE POISON, Mercat "34 Ed." |
| 07 | footer: "Come quietly." and your touch record | Mercat blue-tit poster |

### in care

`in-care.html`

- **47 in care.** The counter rolls up one animal at a time, and an ocelot hangs from a branch in front of it.
- **The walkway**: eight guests as cards. Open one and a file slides in: why it came, since when, what it eats, when it leaves, and what to look for ("count the seconds between two blinks"). Each has a link, e.g. `in-care.html#0412`.
- **Quarantine**: the other 39, as a line-up of numbers you can only read with the cursor. You do not get to see them yet.
- **Next out**: a live countdown to the next 06.10h, and the caiman walking out of the top of the page.

### today

`today.html`

- The date and a **live clock** on Misiones time, with what is happening right now and a "go to now" button.
- **The day, dawn to owls**: you scroll from the 05.40h round to 21.00h. The hour stays on the left and its digits roll, a sun crosses an arc, and after sunset the page turns dark.
- Three real photographs sit under their hours (toucans at breakfast, the howler at 09.30h, macaws at 17.00h) and three drawings live along the day: a hummingbird, somebody asleep at siesta, the owl.
- Small print: "The animals keep the timetable, not us."

### field school

`field-school.html`

- The green poster: a jaguar carrying her cub walks in from the edge. Six to twelve years old, twelve to a class, ninety minutes, zero animals touched.
- **Exercise one: stay still for ten seconds.** A real counter. Move the mouse or scroll and it starts again from zero, with a remark. At ten, somebody comes out to look at you. Your best time is kept.
- **Ninety minutes behind the glass**, minute by minute: phones in the basket, pick one animal, watch it for fifteen minutes, draw what it did and not what it looks like.
- **Things they find out by watching**: five questions. You guess, then you open.
- **Bring a class**: a request form (school, day, hour, up to twelve children, and a box that says you read the rule). It answers with a class number. Nothing is sent anywhere, it stays in the browser.

### released

`released.html`

- **4,212 gone.** The number counts up, and an armadillo stands in front of it. Scroll and it walks away: smaller, higher, gone.
- **The crate**: three planks lift one after the other and Ruta 12 at dawn is behind them. Four lines: the door goes up, we step back ten metres, nobody claps, most of them do not look round.
- **The last twelve out**: a ledger with days in care, when, where, and whether they looked round. Filters for birds, mammals, reptiles and "looked round". Below it, **one bar a year** since 1998; together they make 4,212.
- **Seen again**: a jaguar, an ocelot and a tapir on real camera traps, still walking to the right.
- **The whole count**: 4,536 came in. 4,212 gone, 271 did not make it, 47 still in care, 6 staying.

### visit

`visit.html`

- **The gate, right now**: one giant word, live. `Open.` on yellow, `Closed.` on dark green, with how many people are inside out of forty and how long until last entry or opening. A condor keeps an eye on you.
- **Four kilometres**: Ruta 12 from the bus terminal (km 1641) to the gate (km 1637). The kilometre posts slide past and your volume drops from 96 dB to 0.
- **Forty at a time**: prices, the walkway, rain, the best hour, dogs (no).
- **Empty your pockets**: tap what you are bringing. Water, binoculars and a pencil come in. Perfume, snacks, the flash, a drone and your dog stay in the car, each with its reason.
- **Ruta 12, km 1637**: address, coordinates, telephone, and what to do if you find a hurt animal (call, do not pick it up).

---

## always on

- **Loader**: "please lower your voice."
- **Cursor**: a ring that fills with your calm, and a small label that names what you are over.
- **Header**: live clock in Misiones, open/closed pill, turns light on dark grounds, steps aside when you scroll down.
- **Footer**: "Come quietly.", hours, address, and your record of touch attempts.
- **Reduced motion** is respected: no pinning, no shy animals, everything readable.
- **Mobile**: every page has its own small layout.

---

## easter eggs

- The **Konami code** makes the whole house go quiet: every animal comes out at once.
- Open the **console**: the cat is watching the birds. The cat is not touching the birds.
- `NT.quiet()` calms everything, `NT.record()` shows your touch record, `NT.now()` and `NT.isOpen()` tell you the hour at the gate.
- `NT.gate({ mins: 1300 })` on the visit page shows you the gate at night. `NT.again()` on the field school page puts the ten seconds back to zero.
- Arrive on the visit page after 17.00h, or at night. The gate is honest about it.
- The signature is in the footer of every page, and after `</html>` in every source.

---

## images

Every image is a slot: drop a file in `img/<PAGE>/` with the exact name and it appears by itself (`.png`, `.jpg` and `.webp` are all tried). An empty slot shows its file name and what it wants.

**DRAWING** = an illustration or old naturalist plate of the animal, cut out, on a **transparent PNG**. It sits on the flat colour like in the posters.
**PHOTO** = a normal photograph, `.jpg`, cropped by the layout.

### Drawings (transparent PNG, cut out)

| file | what | where | shape |
|---|---|---|---|
| `HOME/hero-jaguar.png` | jaguar walking, from the side or from above | hero, in front of the letters | landscape 5:4 |
| `HOME/rules-frog.png` | tree frog sitting, three-quarter view | house rules, bottom right | square |
| `HOME/today-toucan.png` | toco toucan on a branch, naturalist plate | programme, bottom right | portrait 4:5 |
| `HOME/school-parrots.png` | two parakeets from behind, heads turned, green duotone | field school, left | almost square |
| `HOME/visit-birds.png` | two small birds on a bare branch | footer, top right | landscape 3:2 |

### Photos

| file | what | where | shape |
|---|---|---|---|
| `HOME/forest.jpg` | atlantic forest canopy, wide, slightly hazy | background of "in care" | wide, full width |
| `HOME/card-jaguar.jpg` | jaguar cub resting, close | pink card | portrait |
| `HOME/card-toucan.jpg` | toco toucan, head and beak | orange card | portrait |
| `HOME/card-caiman.jpg` | caiman, eyes above the water | blue card | portrait |
| `HOME/card-howler.jpg` | black howler monkey in a tree | green card | portrait |
| `HOME/release-1.jpg` `-2` `-3` | one toucan in flight, cut across the three panels (in place) | released | tall |

### In care (`img/INCARE/`)

All in place. The first four cards reuse the home photos (`HOME/card-*.jpg`).

| file | type | what |
|---|---|---|
| `INCARE/head-ocelot.png` | **DRAWING** | ocelot hanging from a branch, in front of the 47 |
| `INCARE/next-caiman.png` | **DRAWING** | caiman from above, walking out of the page |
| `INCARE/ocelot.jpg` `macaw.jpg` `coati.jpg` `tapir.jpg` | PHOTO | the four other walkway cards (from Wikimedia Commons, see credits) |

### Today (`img/TODAY/`)

All in place.

| file | type | what | where |
|---|---|---|---|
| `TODAY/head-howler.png` | **DRAWING** | howler monkey howling, mouth open | top of the page, over the date |
| `TODAY/hummingbird.png` | **DRAWING** | hummingbird hovering, side view | next to 07.00h, breakfast |
| `TODAY/siesta.png` | **DRAWING** | an animal asleep on a branch | next to 13.00h, siesta |
| `TODAY/owl.png` | **DRAWING** | owl, eyes open | next to 21.00h |
| `TODAY/breakfast.jpg` | PHOTO | toco toucan eating papaya | under 07.00h |
| `TODAY/howlers.jpg` | PHOTO | black howler in the tree | under 09.30h |
| `TODAY/macaws.jpg` | PHOTO | two macaws flying | under 17.00h |

### Field school (`img/SCHOOL/`)

All in place.

| file | type | what | where |
|---|---|---|---|
| `SCHOOL/head-mother.png` | **DRAWING** | an animal mother with her young on her back or beside her (howler carrying her baby is perfect), portrait | top of the page, left, under FIELD SCHOOL |
| `SCHOOL/exercise.png` | **DRAWING** | an animal looking straight at you, curious (coati, capuchin, small cat), roughly square | exercise one: it only comes out after you stay still ten seconds |
| `SCHOOL/small-bird.png` | **DRAWING** | a small bird perched, side view, roughly square | bottom right of "Bring a class" |
| `SCHOOL/class.jpg` | PHOTO | children with binoculars and their guide | the ninety minutes |
| `SCHOOL/walkway.jpg` | PHOTO | walkway in the canopy | the ninety minutes, small |
| `SCHOOL/binoculars.jpg` | PHOTO | a child behind binoculars | Bring a class |

### Released (`img/RELEASED/`)

All in place.

| file | type | what | where |
|---|---|---|---|
| `RELEASED/head-leaving.png` | **DRAWING** | an animal seen from behind, walking or flying away from you, portrait | top of the page, over the 4,212: it gets smaller as you scroll |
| `RELEASED/runner.png` | **DRAWING** | a small animal running, side view, landscape 3:2 | next to "The last twelve out", it runs across |
| `RELEASED/staying.png` | **DRAWING** | an old animal sitting still, looking at you, roughly square | the whole count, bottom right, next to "6 staying" |
| `RELEASED/dawn.jpg` | PHOTO | Ruta 12 at dawn, mist over the forest | behind the crate door |
| `RELEASED/seen-1.jpg` `seen-2.jpg` `seen-3.jpg` | PHOTO | jaguar, ocelot, tapir on camera traps | Seen again |

### Visit (`img/VISIT/`)

All in place.

| file | type | what | where |
|---|---|---|---|
| `VISIT/head-watcher.png` | **DRAWING** | Andean condor on a rock, looking over its shoulder | top of the page, standing on the bottom edge next to Open. / Closed. |
| `VISIT/pocket.png` | **DRAWING** | coati standing up, hand out | the pocket check, bottom right |
| `VISIT/butterfly.png` | **DRAWING** | three blue morpho butterflies | find us, between the address and the photo |
| `VISIT/road.jpg` | PHOTO | Ruta 12 at first light, with the bus | the four kilometres |
| `VISIT/sign.jpg` | PHOTO | the yellow toucan road sign "a 60 km/h salvás vidas" | forty at a time |
| `VISIT/forest.jpg` | PHOTO | the forest floor | find us |

### What was changed in the images

Originals are kept untouched in `img/_raw/<PAGE>/`.

- every drawing: empty transparent margins trimmed, so the animal fills its place
- `rules-frog.png`: mirrored, it now looks towards the rule
- `howler.jpg` renamed `card-howler.jpg`; photos resized and compressed
- `card-caiman.jpg`: replaced with a caiman facing you in the water (your original is in `img/_raw/HOME/`)
- `release-1/2/3.jpg`: one photo of a toco toucan in flight, cut into the three offset panels
- `RELEASED/head-leaving.png` and `RELEASED/staying.png` arrived on a black background: the black was removed, they are now transparent cut-outs (your originals are in `img/_raw/RELEASED/`)
- `VISIT/head-watching.png` renamed `head-watcher.png`; it and `VISIT/pocket.png` are cropped at the foot, so they stand on the bottom edge of their section
- `SCHOOL/head-mother.png` is cropped at the body, so on the page it walks in from the left edge and the crop is hidden by the edge

### Photo credits

Photos from Wikimedia Commons, cropped. Full-size copies are in `img/_raw/`.

| file | photo by | licence |
|---|---|---|
| `HOME/release-1/2/3.jpg` | [Jose Tadeu Fischer](https://commons.wikimedia.org/wiki/File:Parque_Estadual_Serra_do_Mar_Tadeu_Fischer_04.jpg) | CC BY-SA 4.0 |
| `HOME/card-caiman.jpg` | [Walter S. Prado](https://commons.wikimedia.org/wiki/File:Caiman_latirostris_walterprado.jpg) | CC BY-SA 4.0 |
| `INCARE/ocelot.jpg` | [Giles Laurent](https://commons.wikimedia.org/wiki/File:080_Ocelot_in_Encontro_das_%C3%81guas_State_Park_Photo_by_Giles_Laurent.jpg) | CC BY-SA 4.0 |
| `INCARE/macaw.jpg` | [Clément Bardot](https://commons.wikimedia.org/wiki/File:Ara_chloropt%C3%A8re_(Ara_chloropterus).jpg) | CC BY-SA 4.0 |
| `INCARE/coati.jpg` | [Bernard Dupont](https://commons.wikimedia.org/wiki/File:South_American_Coati_(Nasua_nasua)_(48300353327).jpg) | CC BY-SA 2.0 |
| `INCARE/tapir.jpg` | [Christopher Borges](https://commons.wikimedia.org/wiki/File:Tapirus_terrestris_-_....Christopher_Borges...._-_356637817.jpeg) | CC BY-SA 4.0 |
| `TODAY/breakfast.jpg` | [Bernard Dupont](https://commons.wikimedia.org/wiki/File:Toco_Toucan_(Ramphastos_toco)_eating_papaya_..._(48424669302).jpg) | CC BY-SA 2.0 |
| `TODAY/howlers.jpg` | [Ezequiel Ignacio Vera](https://commons.wikimedia.org/wiki/File:Macho_de_Caray%C3%A1.jpg) | CC BY 4.0 |
| `TODAY/macaws.jpg` | [Giles Laurent](https://commons.wikimedia.org/wiki/File:189_Red-and-green_macaw_couple_flying_in_Chapada_dos_Guimar%C3%A3es_National_Park_Photo_by_Giles_Laurent.jpg) | CC BY-SA 4.0 |
| `SCHOOL/class.jpg` | [Gentry George, U.S. Fish and Wildlife Service](https://commons.wikimedia.org/wiki/File:Kids_look_for_birds_with_their_binoculars.jpg) | public domain |
| `SCHOOL/binoculars.jpg` | [Santa Monica Mountains National Recreation Area, NPS](https://commons.wikimedia.org/wiki/File:Every_Kid_in_a_Park_-_Bird_Watching_Activity_(27273761010).jpg) | public domain |
| `SCHOOL/walkway.jpg` | [David Stanley](https://commons.wikimedia.org/wiki/File:Iwokrama_Canopy_Walkway_(13929717907).jpg) | CC BY 2.0 |
| `RELEASED/dawn.jpg` | [Horacio Cambeiro](https://commons.wikimedia.org/wiki/File:Entre_bruma_y_monte_vista_desde_el_km_1450_de_la_Ruta_Nacional_12,_donde_el_arroyo_Cu%C3%B1a_Pir%C3%BA_acompa%C3%B1a_el_despertar_del_d%C3%ADa.jpg) | CC BY-SA 4.0 |
| `RELEASED/seen-1.jpg` | [Richard Hatakeyama](https://commons.wikimedia.org/wiki/File:Jaguar_(Panthera_onca)_at_the_Rio_Doce_state_park_001.png) | CC BY-SA 4.0 |
| `RELEASED/seen-2.jpg` | [Richard Hatakeyama](https://commons.wikimedia.org/wiki/File:Ocelot_(Leopardus_pardalis)_at_the_Rio_Doce_state_park_001.png) | CC BY-SA 4.0 |
| `RELEASED/seen-3.jpg` | [Richard Hatakeyama](https://commons.wikimedia.org/wiki/File:Lowland_tapir_(Tapirus_terrestris)_at_the_Rio_Doce_state_park_001.png) | CC BY-SA 4.0 |
| `VISIT/road.jpg` | [Horacio Cambeiro](https://commons.wikimedia.org/wiki/File:Primeras_luces_sobre_la_Ruta_Nacional_12,_en_jurisdicci%C3%B3n_de_Puerto_Leoni,_la_ruta_se_abre_paso_en_la_calma_de_la_selva,_mientras_bancos_de_niebla_abrazan_suavemente_el_horizonte.jpg) | CC BY-SA 4.0 |
| `VISIT/sign.jpg` | [Horacio Cambeiro](https://commons.wikimedia.org/wiki/File:Puerto_Iguaz%C3%BA_%C2%B7_Km_1621_en_Puerto_Pen%C3%ADnsula_%C2%ABA_60_kil%C3%B3metros_por_hora_salva_vidas%C2%BB_%C2%B7_Advertencia_de_Radares_de_velocidad_en_la_Provincia_de_Misiones_sobre_Ruta_Nacional_12.jpg) | CC BY-SA 4.0 |
| `VISIT/forest.jpg` | [Carolina Camila Baqué](https://commons.wikimedia.org/wiki/File:Charca_en_sendero_macuco.jpg) | CC BY-SA 4.0 |

---

## run it

No build step. Any static server works:

```bash
python3 -m http.server 5920
```

then open `http://localhost:5920`.

---

## structure

```
index.html  in-care.html  today.html  field-school.html  released.html  visit.html

css/style.css         shared: grounds, slots, cards, header, loader, cursor, stamp, footer
css/home.css  in-care.css  today.css  field-school.css  released.css  visit.css

js/main.js            window.NT: image slots, the calm engine, cursor, stamp, misiones clock, loader
js/home.js
js/in-care.js         the 8 walkway guests (NT.guests) and the 39 in quarantine
js/today.js           the timetable (NT.day)
js/field-school.js    the ten seconds, the questions, the class request
js/released.js        the crate, the ledger (NT.gone), one bar a year
js/visit.js           the live gate, the road, the pocket check (NT.pockets)

img/HOME/  INCARE/  TODAY/  SCHOOL/  RELEASED/  VISIT/
img/_raw/             every original, untouched
VIBES/                the moodboard: fourteen animal posters
```

---

## stack

HTML, CSS, vanilla JavaScript. [GSAP 3.12](https://gsap.com) + ScrollTrigger for motion, [Lenis](https://lenis.darkroom.engineering) for scroll. Type from Google Fonts: Familjen Grotesk, DM Mono, Reenie Beanie.

NO TOCAR is a concept. The house, the animals' numbers and the prices are invented; the forest, the road and the animals are real.

**ghostly.grl ♥**
