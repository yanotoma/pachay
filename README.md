# Pachay — El mundo a través del tiempo

**Pachay** ([pachay.yanotoma.com](https://pachay.yanotoma.com)) es un atlas histórico mundial interactivo: un globo terráqueo 3D y mapa mundi donde puedes viajar por los siglos, comparar qué ocurría simultáneamente en distintas regiones del planeta y explorar qué civilizaciones ocuparon cualquier coordenada a lo largo de la historia.

Su nombre viene del quechua: *pacha* —tiempo, época, espacio y mundo— más el posesivo de primera persona *-y* (**"mi mundo / mi tiempo"**).

---

## Arquitectura (AWS Amplify Free Tier)

* **Frontend & SSR:** TanStack Start (React + Vite + Nitro) + Tailwind CSS
* **Mapa / Globo 3D:** MapLibre GL JS v5 (`globe` + `mercator`)
* **Hosting & Base de datos:** Nuevo **AWS Amplify** (PostgreSQL 17 + **PostGIS** + **`pgvector`**)
* **Autenticación:** Better Auth (integrado nativamente en AWS Amplify + PostgreSQL)
* **Almacenamiento estático geográfico:** Amazon S3 (snapshots GeoJSON/TopoJSON históricos) + Amplify CDN

---

## Fuentes de datos previstas

* **Natural Earth** (Dominio Público): costas, océanos, lagos y ríos base.
* **[aourednik/historical-basemaps](https://github.com/aourednik/historical-basemaps)** (GPL-3.0): fronteras históricas mundiales por época.
* **Wikidata / Wikipedia** (CC0 / CC BY-SA): hitos y eventos históricos georreferenciados.

---

## Desarrollo local

*(En configuración inicial — ver `amplify.jsonc` una vez inicializado con `aws amplifygen3 local init`.)*
