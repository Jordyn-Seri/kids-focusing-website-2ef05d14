## Goal
Remove the contact form. Direct visitors to call or email Dr. Mueller to schedule.

## Changes (src/routes/contact.tsx)
- Delete the `ContactForm` and `Field` components (and unused `useState` import).
- Replace the two-column grid with a centered, single-column layout featuring two prominent CTA cards:
  - **Call** — large tappable button: `516-822-6212` (`tel:` link)
  - **Email** — large tappable button: `jmuellerpsyd@gmail.com` (`mailto:` link)
- Keep the "Practice Information" card (address, phone, email, telehealth note, private-pay disclaimer) and the embedded Google Map below the CTAs.
- Update the hero subheading from "Send a message and Dr. Mueller will respond personally…" to something like: "Call or email Dr. Mueller directly to schedule your free consultation — she responds personally, usually within one business day."

## Out of scope
- Nav and home page "Schedule a Free Consultation" buttons keep linking to `/contact` (now a call/email page).