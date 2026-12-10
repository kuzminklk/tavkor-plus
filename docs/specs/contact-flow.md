# Contact flow

Status: implemented
Owner: frontend
Related: [content-policy](content-policy.md) · [../content/source-data.md](../content/source-data.md) · [../decisions/0005-static-site-no-backend.md](../decisions/0005-static-site-no-backend.md)

There is **no backend, no form submission, no cookies and no stored personal
data**. Every enquiry leaves the site through the user's own phone, mail client
or a map service.

## Channels on the site

| Channel        | Implementation                                                                | Where                                |
| -------------- | ----------------------------------------------------------------------------- | ------------------------------------ |
| Phone          | `tel:` links, numbers exactly as published by the company                     | Header, contacts, careers, footer    |
| Email          | `mailto:tavkor@mail.ru`                                                       | Contacts, careers, documents, footer |
| Map links      | Google Maps / Yandex Maps / OpenStreetMap deep links built from office coords | Contacts, footer                     |
| Social (Viber) | Only where the company publishes a Viber chat link — currently not surfaced   | —                                    |
| Instagram      | No official account exists; not linked                                        | —                                    |

## Rules

- No HTML form that posts anywhere. If a future brief form is added, it must be
  a client-side handoff (mailto/tel) or a documented serverless endpoint with its
  own privacy policy and ADR.
- No embedded map iframes, no third-party widgets, no external scripts.
- External links use `rel="noreferrer"`.
- Phone numbers that are not meant for public enquiry (personal mobiles beyond
  the company's own contacts page) are not published.
- The careers page routes applications to the HR department's published phone
  and the company email; the site never collects CVs.
- Privacy page explains the above: no cookies, no analytics, no stored data.

## Acceptance criteria

- Every displayed phone number is a working `tel:` href matching the displayed
  digits.
- The email link opens a mail client with the company address.
- Map links open the correct office coordinates and carry `rel="noreferrer"`.
- No network request to a third party is made on page load (checked in the
  browser audit).
