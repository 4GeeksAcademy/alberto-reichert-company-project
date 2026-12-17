Team design based on BRIEFING.md needs. BRIEFING.md does not define these fields.

# Brasaland public website — form and content specification

## Section A: Form contract (Brasa Points sign-up)

Use each field name as both its `name` and `id`. For radio and checkbox groups, use the field name plus the value as the id (for example, `has_stamp_card_yes`).

| Field | Type | Required | Values / rule | Messages (es) |
|---|---|---|---|---|
| first_name | text | yes | 2–50 characters; letters, spaces, accents, hyphens, apostrophes | Empty: "Escribe tu nombre." Short: "El nombre debe tener al menos 2 letras." Characters: "El nombre solo puede llevar letras, espacios, guiones y apóstrofos." |
| last_name | text | yes | Same as first_name | Empty: "Escribe tu apellido." Short: "El apellido debe tener al menos 2 letras." Characters: "El apellido solo puede llevar letras, espacios, guiones y apóstrofos." |
| birth_date | date | yes | Real date, 1900 or later, not in the future, 18 or older today | Empty: "Indica tu fecha de nacimiento." Invalid: "Escribe una fecha válida." Future: "La fecha no puede ser futura." Under 18: "Debes tener 18 años o más para registrarte." |
| email | email | yes | Exactly one @, with non-empty text before it and no spaces; domain has at least one dot and ends in 2 or more letters; neither part starts or ends with a dot or contains consecutive dots; max 254 characters | Empty: "Escribe tu correo electrónico." Format: "Escribe un correo válido, por ejemplo nombre@correo.com." |
| country | select | yes | CO = Colombia, US = Estados Unidos | "Selecciona tu país." |
| phone | tel | yes | Ignore spaces, hyphens, parentheses and a leading +57 or +1 that matches the country. CO: 10 digits starting with 3. US: 10 digits, with the area code and the next group each starting with 2–9 | Empty: "Escribe tu teléfono." No country: "Selecciona primero tu país." CO: "El celular colombiano debe tener 10 dígitos y empezar por 3." US: "El teléfono de Estados Unidos debe tener 10 dígitos válidos, incluido el código de área." |
| city | text | yes | 2–60 characters; letters, spaces, accents, periods, hyphens, apostrophes | Empty: "Escribe tu ciudad." Short: "La ciudad debe tener al menos 2 letras." Characters: "La ciudad contiene caracteres no permitidos." |
| preferred_language | radio | yes | es = Español, en = English | "Elige tu idioma preferido." |
| visit_frequency | select | yes | first_time = Es mi primera vez, occasionally = De vez en cuando, monthly = Cada mes, weekly = Cada semana | "Indica con qué frecuencia nos visitas." |
| has_stamp_card | radio | yes | yes = Sí, no = No | "Indica si tienes una tarjeta de sellos Brasa Points." |
| interests | checkbox group | no | new_dishes = Nuevos platos, promotions = Promociones, online_ordering = Pedidos en línea. Zero or more | None |
| privacy_consent | checkbox | yes | Must be checked | "Debes autorizar el uso de tus datos para registrarte." |
| marketing_consent | checkbox | no | Unchecked by default | None |

### Fieldsets

- "Datos personales": first_name, last_name, birth_date
- "Contacto y ubicación": email, country, phone, city, preferred_language
- "Tu experiencia Brasaland": visit_frequency, has_stamp_card, interests
- "Permisos": privacy_consent, marketing_consent

### Dynamic validation and excluded data

- When `country` changes, KEEP the phone value and re-validate it if it is not empty.
- Not collected here: points and member ID (created by the system), and order history (from the points of sale). Favourite location and dishes wait for the real lists.

## Section B: Public-safe facts (with BRIEFING.md lines)

- Grilled food restaurant chain, founded in 2008 in Medellín as a single family-run location (7)
- 14 company-owned restaurants in Colombia and Florida (7)
- Three commitments: the same taste in Medellín or Miami, warm and consistent service, a fast kitchen (9)
- Headquarters in Medellín, office in Miami; led by Mariana Restrepo, the founder's daughter (13)
- A Brasaland burger is prepared and presented the same way in every kitchen (25)
- Brasa Points is the loyalty programme (69)

## Section C: Internal, never publish

Revenue, employee count, app rating, stamp card usage figures, staff turnover, supplier and ordering problems, missing data or systems, competitor comparisons, and department managers' names.

## Section D: Palette

- Page background: `bg-stone-50`; primary text: `text-stone-900`; secondary text: `text-stone-600`.
- Main buttons and links: `orange-700`; hover: `orange-800`; buttons use white text.
- Dark sections and footer: `bg-stone-900` with `text-stone-50`; accents use `text-amber-400`.
- Input borders: `stone-500`. Errors: `red-700`. Success: `green-700`.
- Focus ring: `orange-700` on light backgrounds and `amber-400` on dark backgrounds.
- Never use amber text on light backgrounds.
- Maintain at least 4.5:1 contrast for text/background pairs.
