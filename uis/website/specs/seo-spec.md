# Brasaland Website SEO Specification

Metadata, social metadata, schema.org JSON-LD, and FAQ copy for the public website.

**Last updated:** 2027-01-01

---

## Scope

This specification covers `index.html` and `application.html`. JSON-LD remains in Spanish, which is the default language. Both pages share the organization and website identifiers:

- Organization: `./#organization`
- WebSite: `./#website`

## 1. Metadata

Use exactly the following values.

| Page | Language | Title | Meta description |
|---|---|---|---|
| `index.html` | ES | Brasaland \| Restaurantes a la brasa en Colombia y Florida | Restaurantes de comida a la brasa nacidos en Medellín en 2008. Conoce nuestra historia, dónde estamos en Colombia y Florida, y cómo unirte a Brasa Points. |
| `index.html` | EN | Brasaland \| Grill Restaurants in Colombia and Florida | Grill restaurants born in Medellín in 2008. Discover our story, where to find us in Colombia and Florida, and how to join Brasa Points, our loyalty program. |
| `application.html` | ES | Únete a Brasa Points \| Programa de lealtad de Brasaland | Regístrate en Brasa Points, el programa de lealtad de Brasaland. Completa el formulario en línea y cuéntanos cómo prefieres recibir nuestras novedades. |
| `application.html` | EN | Join Brasa Points Today \| Brasaland Loyalty Program | Sign up for Brasa Points, the Brasaland loyalty program. Fill in the short online form and tell us how you would like to receive our latest news and updates. |

### Open Graph

For `index.html`:

- ES `og:type`: `website`
- ES `og:title`: `Brasaland | Restaurantes a la brasa en Colombia y Florida`
- ES `og:description`: `Restaurantes de comida a la brasa nacidos en Medellín en 2008. Conoce nuestra historia, dónde estamos en Colombia y Florida, y cómo unirte a Brasa Points.`
- ES `og:locale`: `es_CO`
- EN `og:type`: `website`
- EN `og:title`: `Brasaland | Grill Restaurants in Colombia and Florida`
- EN `og:description`: `Grill restaurants born in Medellín in 2008. Discover our story, where to find us in Colombia and Florida, and how to join Brasa Points, our loyalty program.`
- EN `og:locale`: `en_US`

For `application.html`:

- ES `og:type`: `website`
- ES `og:title`: `Únete a Brasa Points | Programa de lealtad de Brasaland`
- ES `og:description`: `Regístrate en Brasa Points, el programa de lealtad de Brasaland. Completa el formulario en línea y cuéntanos cómo prefieres recibir nuestras novedades.`
- ES `og:locale`: `es_CO`
- EN `og:type`: `website`
- EN `og:title`: `Join Brasa Points Today | Brasaland Loyalty Program`
- EN `og:description`: `Sign up for Brasa Points, the Brasaland loyalty program. Fill in the short online form and tell us how you would like to receive our latest news and updates.`
- EN `og:locale`: `en_US`

### Twitter summary tags

Use `twitter:card` with the value `summary` on both pages.

For `index.html`:

- ES `twitter:title`: `Brasaland | Restaurantes a la brasa en Colombia y Florida`
- ES `twitter:description`: `Restaurantes de comida a la brasa nacidos en Medellín en 2008. Conoce nuestra historia, dónde estamos en Colombia y Florida, y cómo unirte a Brasa Points.`
- EN `twitter:title`: `Brasaland | Grill Restaurants in Colombia and Florida`
- EN `twitter:description`: `Grill restaurants born in Medellín in 2008. Discover our story, where to find us in Colombia and Florida, and how to join Brasa Points, our loyalty program.`

For `application.html`:

- ES `twitter:title`: `Únete a Brasa Points | Programa de lealtad de Brasaland`
- ES `twitter:description`: `Regístrate en Brasa Points, el programa de lealtad de Brasaland. Completa el formulario en línea y cuéntanos cómo prefieres recibir nuestras novedades.`
- EN `twitter:title`: `Join Brasa Points Today | Brasaland Loyalty Program`
- EN `twitter:description`: `Sign up for Brasa Points, the Brasaland loyalty program. Fill in the short online form and tell us how you would like to receive our latest news and updates.`

## 2. Schema.org JSON-LD

### `index.html`

Use one `<script type="application/ld+json">` containing one `@graph` with exactly these entity types: `Organization`, `WebSite`, `WebPage`, and `FAQPage`. Keep the organization facts currently in the landing page.

`hasPart` and `FAQPage` are added together in the FAQ phase.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "./#organization",
      "name": "Brasaland",
      "description": "Cadena de restaurantes de comida a la brasa fundada en Medellín en 2008, con 14 restaurantes propios en Colombia y Florida.",
      "foundingDate": "2008",
      "address": [
        {
          "@type": "PostalAddress",
          "addressLocality": "Medellín",
          "addressCountry": "CO"
        },
        {
          "@type": "PostalAddress",
          "addressLocality": "Miami",
          "addressRegion": "Florida",
          "addressCountry": "US"
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "./#website",
      "name": "Brasaland",
      "inLanguage": ["es", "en"],
      "publisher": {
        "@id": "./#organization"
      }
    },
    {
      "@type": "WebPage",
      "@id": "./#webpage",
      "name": "Brasaland | Restaurantes a la brasa en Colombia y Florida",
      "description": "Restaurantes de comida a la brasa nacidos en Medellín en 2008. Conoce nuestra historia, dónde estamos en Colombia y Florida, y cómo unirte a Brasa Points.",
      "inLanguage": "es",
      "isPartOf": {
        "@id": "./#website"
      },
      "about": {
        "@id": "./#organization"
      },
      "hasPart": {
        "@id": "./#faqpage"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "./#faqpage",
      "inLanguage": "es",
      "isPartOf": {
        "@id": "./#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "./#faq-que-es-brasaland",
          "name": "¿Qué es Brasaland?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Brasaland es una cadena de restaurantes de comida a la brasa fundada en Medellín en 2008. Conserva un sabor de brasa consistente, un servicio cálido y una cocina que se mueve rápido."
          }
        },
        {
          "@type": "Question",
          "@id": "./#faq-donde-opera-brasaland",
          "name": "¿Dónde opera Brasaland?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Brasaland opera en Colombia y en Florida, Estados Unidos. Su sede está en Medellín y su oficina en Miami coordina los restaurantes de Florida."
          }
        },
        {
          "@type": "Question",
          "@id": "./#faq-cuantos-restaurantes",
          "name": "¿Cuántos restaurantes tiene Brasaland?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Brasaland tiene 14 restaurantes propios. Operan en Colombia y Florida."
          }
        },
        {
          "@type": "Question",
          "@id": "./#faq-que-es-brasa-points",
          "name": "¿Qué es Brasa Points?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Brasa Points es el programa de lealtad de Brasaland. Permite que los clientes se registren y reciban información según sus preferencias."
          }
        },
        {
          "@type": "Question",
          "@id": "./#faq-como-unirse",
          "name": "¿Cómo puedo unirme a Brasa Points?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Puedes abrir el formulario de Brasa Points desde esta página y completar tus datos. El formulario también permite indicar qué novedades deseas recibir."
          }
        }
      ]
    }
  ]
}
```

### `application.html`

Use one `<script type="application/ld+json">` containing one `@graph` with exactly these entity types: `Organization` reference, `WebSite` reference, `WebPage`, and `BreadcrumbList`. The JSON-LD stays in Spanish.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "./#organization",
      "name": "Brasaland"
    },
    {
      "@type": "WebSite",
      "@id": "./#website",
      "name": "Brasaland",
      "inLanguage": ["es", "en"],
      "publisher": {
        "@id": "./#organization"
      }
    },
    {
      "@type": "WebPage",
      "@id": "./application.html#webpage",
      "name": "Únete a Brasa Points | Programa de lealtad de Brasaland",
      "description": "Regístrate en Brasa Points, el programa de lealtad de Brasaland. Completa el formulario en línea y cuéntanos cómo prefieres recibir nuestras novedades.",
      "inLanguage": "es",
      "isPartOf": {
        "@id": "./#website"
      },
      "breadcrumb": {
        "@id": "./application.html#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "./application.html#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Inicio",
          "item": "./"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Únete a Brasa Points",
          "item": "./application.html"
        }
      ]
    }
  ]
}
```

## 3. FAQ

The FAQs are in Spanish by default. The English versions are for the same page content when the language switch selects English.

### FAQ 1: What Brasaland is

**ES:** ¿Qué es Brasaland?

Brasaland es una cadena de restaurantes de comida a la brasa fundada en Medellín en 2008. Conserva un sabor de brasa consistente, un servicio cálido y una cocina que se mueve rápido.

**EN:** What is Brasaland?

Brasaland is a grilled-food restaurant chain founded in Medellín in 2008. It keeps consistent grilled flavor, warm service, and a fast-moving kitchen.

**Sources:** `BRIEFING.md:7` (chain, founding year and city); `BRIEFING.md:9` (consistent taste, warm service and fast kitchen).

### FAQ 2: Where Brasaland operates

**ES:** ¿Dónde opera Brasaland?

Brasaland opera en Colombia y en Florida, Estados Unidos. Su sede está en Medellín y su oficina en Miami coordina los restaurantes de Florida.

**EN:** Where does Brasaland operate?

Brasaland operates in Colombia and Florida, United States. Its headquarters is in Medellín, and its Miami office coordinates the Florida restaurants.

**Sources:** `BRIEFING.md:7` (two countries); `BRIEFING.md:13` (Medellín headquarters and Miami office); `uis/website/index.html:106-117` (visible location copy).

### FAQ 3: How many restaurants Brasaland has

**ES:** ¿Cuántos restaurantes tiene Brasaland?

Brasaland tiene 14 restaurantes propios. Operan en Colombia y Florida.

**EN:** How many restaurants does Brasaland have?

Brasaland has 14 company-owned restaurants operating in Colombia and Florida.

**Sources:** `BRIEFING.md:7` (14 restaurants across Colombia and Florida); `uis/website/index.html:79` (visible 14-restaurants statement).

### FAQ 4: What Brasa Points is

**ES:** ¿Qué es Brasa Points?

Brasa Points es el programa de lealtad de Brasaland. Permite que los clientes se registren y reciban información según sus preferencias.

**EN:** What is Brasa Points?

Brasa Points is Brasaland's loyalty program. It lets customers register and receive information based on their preferences.

**Sources:** `BRIEFING.md:69` (Brasa Points loyalty program); `uis/website/application.html:39-40` (registration and preferences); `uis/website/specs/form-spec.md:48` (public-safe Brasa Points fact).

### FAQ 5: How to join Brasa Points

**ES:** ¿Cómo puedo unirme a Brasa Points?

Puedes abrir el formulario de Brasa Points desde esta página y completar tus datos. El formulario también permite indicar qué novedades deseas recibir.

**EN:** How can I join Brasa Points?

Open the Brasa Points form from this page and complete your details. The form also lets you choose which news and updates you would like to receive.

**Sources:** `uis/website/application.html:39-40` (form heading and registration copy); `uis/website/application.html:53-202` (short registration form); `uis/website/specs/form-spec.md:5-23` (form fields and preferences).

## 4. Out of scope

The following items are not included:

| Item | Reason |
|---|---|
| Address | Street addresses are not in `BRIEFING.md`. |
| Phone | Phone numbers are not in `BRIEFING.md`. |
| Hours | Opening hours are not in `BRIEFING.md`. |
| Prices | Prices are not in `BRIEFING.md`. |
| Social links | Social account URLs or handles are not in `BRIEFING.md`. |
| Ratings | Ratings are not public-source facts in `BRIEFING.md`. |
| Canonical | A permanent public URL has not been established. |
| `og:url` | A permanent public URL has not been established. |
| `og:image` | A permanent public URL and approved social image URL have not been established. |
| `sitemap.xml` | A permanent public URL is required to create accurate canonical and sitemap content. |
| `robots.txt` | A permanent public URL and crawl policy are required before publishing directives. |
| `hreflang` | Spanish and English currently share one URL, and separate localized routes do not exist. |

`@id` values and breadcrumb URLs stay relative until a permanent public URL exists. Once a permanent URL exists, they become absolute URLs.

Do not publish revenue, employee counts, app ratings, stamp-card usage figures, internal problems, supplier or ordering problems, or department manager names.
