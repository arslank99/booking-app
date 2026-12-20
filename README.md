# Booking App — React Frontend

A React 18 / Create React App frontend for a hotel booking website.

## Requirements
- Node.js 18 or newer
- npm

## Setup
```bash
npm install
npm start
```

The development server opens at http://localhost:3000.

## Production build
```bash
npm run build
```

## Frontend routes
| Route | Page |
|---|---|
| `/` | Home |
| `/hotels` | Hotel search results |
| `/hotel/:id` | Hotel details and image gallery |
| `/booking/:id` | Booking flow placeholder |
| `/login` | Login form placeholder |
| `/register` | Registration form placeholder |
| `/profile` | Account overview placeholder |
| `*` | 404 not found |

## Project structure
```text
src/
  App.js
  index.js
  Style.css
  components/
    feature/
    footer/
    header/
    home/
    hotel/
    mailList/
    navbar/
    property/
    propertySect/
    single-hotel/
  images/
  pages/
    auth/
    booking/
    not-found/
    profile/
```

## Important integration notes
This repository is a frontend only. Login, registration, user profile, availability, reservation creation, payment, newsletter subscription and live hotel search need a backend/API integration. The current login/register and booking screens clearly indicate where those integrations belong; they do not create real accounts or accept payments. Configure the API base URL in `.env` using `.env.example` as a template.
