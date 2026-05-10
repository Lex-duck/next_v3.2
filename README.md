# Workspace (Naptár + Projektek + Ajánlat + Dokumentumok)

## Indítás
```bash
npm install
npm run prisma:migrate
npm run prisma:generate
npm run seed   # opcionális
npm run dev
```

## Adatbázis
- Prisma + SQLite (dev.db)
- `.env`: `DATABASE_URL="file:./dev.db"`

## Projektek státuszváltás szabályok
- Ajánlat -> Futó: csak akkor, ha van **határidő**
- Ajánlat -> Zárt / Futó -> Zárt: ha van **határidő**, akkor kell:
  - Ajánlat aláírva = igen
  - Számla kiállítva = igen
  - Dokumentumok: **aláírt ajánlat fájl** + **számla fájl** feltöltve

## Projekt részletek szerkesztése
- Alapból csak olvasható.
- **Szerkesztés** gomb → módosítás → **Mentés**.

## Dokumentumok
- Oldal: `/documents`
- Feltöltés helye: `public/uploads`
- API: `POST /api/uploads` (multipart form-data: projectId, type, version?, file)
- Névkonvenció:
  - Aláírt ajánlat: `projectId_ajanlat_vX_alairva.*`
  - Számla: `projectId_szamla.*`


## Dokumentum kategóriák (javasolt)
- Projekt: ajánlat, aláírt ajánlat, szerződés, TIG/átadás, számla, meeting jegyzőkönyv, egyéb
- Céges: cégiratok, számvitel/pénzügy, belső szabályzatok, adatvédelem/GDPR, sablonok/ÁSZF, biztosítások/engedélyek, egyéb
- Alkalmazotti: munkaszerződés, jelenléti ív/munkaidő, szabadság/távollét, bér, adatkezelés, munkavédelem/oktatás, egyéb


## Keresés
- Projektek oldalon: „Gyors keresés” mező a projektek adataiban **és** a projekthez feltöltött dokumentumok (fájlnév, típus, kategória) mezőiben is keres.
- Dokumentumok oldalon: „Keresés (szabad szöveg)” mező minden látható dokumentum mezőin keres, és felkínál finomító gombokat (projekt / típus / kategória).


## Kapcsolatok
- Új menüpont: /contacts
- Partnerek: CRUD (felvétel/szerkesztés/törlés)
- Ajánlat wizard: a „Megrendelő cég adatai” lépésnél partner választható, és automatikusan kitölti a mezőket.

## Éles (production) – Mail/Chat/Meeting
A Mail/Chat/Meeting panelek most UI scaffoldok.
Éles használathoz minimum: Auth + integrációk (mail: Graph/IMAP; chat: WebSocket; meeting: WebRTC + STUN/TURN).


## Bejelentkezés (demo)
- Oldalvédelmet middleware ad (cookie alapú session).
- Felhasználók (seed):
  - admin / admin (admin)
  - Kacsa / anyakacsa (owner)
  - NagyKacsa / apakacsa (staff, pénzügy rejtve a projektekben)

Megjegyzés: a jelszavak most plaintext demo. Élesben: hash + salt + auth library.


## Számlázás
- /billing: kimenő számlák + beállítások
- Nyomtatás/PDF: HTML printable nézet (böngésző print).
- NAV Online Számla: státusz mezők előkészítve (navStatus/navLastError), beküldés későbbi iteráció.


## Local setup
```bat
npm install
npm run db:setup
npm run dev
```
