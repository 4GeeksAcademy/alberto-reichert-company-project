# Project Brief — Brasaland

What Brasaland is, what problems it solves, and who does what.

**Last updated:** 2026-12-10

---

## Company overview

Brasaland is a grilled-food restaurant chain founded in 2008 in Medellín, Colombia. It operates **14 company-owned locations** across Colombia and Florida (USA), employs **~115 people**, and generates **~USD 6M/year** in revenue. Currencies are **COP and USD**; languages are **Spanish and English**. The brand promise is consistent food, warm service, and fast kitchens — but the company's current tooling was built for a single restaurant, not a two-country chain.

## Mission (Brasaland Digital)

The internal team called **Brasaland Digital** (created by CEO Mariana Restrepo) exists to build the tools, systems, and automations that let Brasaland operate like a modern company without losing its identity.

## Departments, owners, and pain points

### 🍖 Restaurant Operations — Felipe Guerrero
- **Pain point:** 14 locations run in isolation; no real-time visibility on covers, sales, or stock.
- **Needs:** Real-time sales dashboard per location (COP + USD), intelligent ingredient ordering based on historical sales and stock, automated no-sales alerts.

### 🛒 Procurement and Suppliers — Lucía Fernández
- **Pain point:** ~20 suppliers across two markets; price negotiation by email/Excel; price changes discovered on invoice arrival.
- **Needs:** Supplier management with price history and alerts, consolidated purchasing visibility across markets.

### 📱 Marketing and Digital Experience — Camila Ospina
- **Pain point:** 2019 static website (no online orders, 2.8★ app rating); "Brasa Points" loyalty on physical stamp cards (60% unused, zero customer data).
- **Needs:** Digital loyalty + ordering app, customer CRM with order history, personalisation engine.

### 🧑‍🤝‍🧑 People and Culture — Ashley Turner (Miami)
- **Pain point:** 115 people, 14 locations, two labour laws; HR runs by email/Excel; manual onboarding.
- **Needs:** Internal HR portal (holidays, absences), automated onboarding, HR KPI dashboard (turnover, absenteeism, vacancy fill times) segmented by country.

### 🎓 Training and Quality Standards — Jake Morrison (Miami)
- **Pain point:** Training materials in un-navigable Google Drive; recipe updates take days across two languages.
- **Needs:** Searchable recipe catalogue, structured onboarding path, system that pushes updates to all 14 locations simultaneously (ES/EN optional).

### 💻 Technology — Nicolás Park (Medellín)
- **Pain point:** Near-zero stack — static website, outdated app, incompatible POS terminals, spreadsheets as management systems.
- **Needs:** Central Brasaland API (locations, menus, sales, customers, suppliers), real-time location telemetry, data pipeline for dashboards.

### 📊 Executive Direction — Mariana Restrepo
- **Pain point:** Decisions based on phone calls, weekly PDF reports (arrive Tuesday), intuition; no real-time answers.
- **Needs:** Executive dashboard (total sales USD + COP), AI assistant for natural-language queries, automated weekly report every Monday at 7:00.

## Source

All facts drawn from [`../BRIEFING.md`](../BRIEFING.md).