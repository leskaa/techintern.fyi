# TechIntern.fyi

> **Deprecated — unmaintained.** This repository is retained solely as a historical portfolio project. The frontend was hosted on Netlify, but its former Heroku backend is no longer available. The historical deployment cannot load internship data.

This single-page app let students crowdsource internship data across technology companies. It used the [Internships GraphQL API](https://github.com/leskaa/internships-graphql-api).

## Development

Use Node.js 24 LTS (`nvm use`). Run `npm ci`, then:

- `npm start` runs the development server at [http://localhost:3000](http://localhost:3000). Run the API separately at `http://localhost:4000/graphql`, or set `VITE_GRAPHQL_URL` in `.env.local` to use another endpoint.
- `npm test` watches tests in an interactive terminal; use `npm test -- --run` for a single run.

## Deployment reference

1. Deploy the API separately and get its public HTTPS GraphQL URL. If the API is on a different origin, configure it to allow GraphQL POST requests and CORS preflights from your frontend's origin.
2. Set `VITE_GRAPHQL_URL` to that full endpoint URL in the Netlify environment for the **Builds** scope and the deploy contexts you use. For local production builds, export the variable or set it in `.env.production.local`. The URL is embedded in the public frontend; do not put secrets in it.
3. Run or trigger `npm run build`. It fails if the endpoint is missing or invalid and otherwise writes the site to `build/`, the Netlify publish directory. Rebuild and redeploy whenever the endpoint changes.