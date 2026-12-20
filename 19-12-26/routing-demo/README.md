# Routing Demo

An Angular employee-portal example demonstrating route configuration, lazy-loaded pages, route guards, resolver data, authentication, and HTTP interceptors.

## Run the project

From this directory, install the dependencies and start the development server:

```bash
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200). The app uses the DummyJSON authentication API, so login and profile requests require an internet connection and working access to `dummyjson.com`.

Other useful commands:

```bash
npm run build
npm test
```

## Active routes

| URL | Page | Routing behavior |
| --- | --- | --- |
| `/` | Home | Displays the home page. |
| `/login` | Login | Authenticates with DummyJSON. Successful login navigates to `/payroll`. |
| `/payroll` | Payroll | Lazy-loads the page and requires an authenticated user. Unauthenticated users are sent to `/login`. |
| `/reports` | Employee Reports | Lazy-loads the page after the reports resolver supplies report data. |
| `/admin` | Administration | Requires an authenticated user with the `admin` role. |
| `/access-denied` | Access Denied | Displays the authorization-denied page. |

The route table is defined in `src/app/app.routes.ts`. There is no wildcard route, so unknown URLs do not currently have a custom not-found page.

## Routing and authentication flow

1. The root component provides navigation links and displays the current role when authenticated.
2. The login page sends the entered username and password to `https://dummyjson.com/auth/login`. The authentication service stores the returned access token, then requests the user's profile to obtain their role.
3. The `authGuard` protects `/payroll`. If there is no token, it redirects to `/login`.
4. The `adminGuard` protects `/admin`. It redirects unauthenticated users to `/login`, allows users whose role is `admin`, and sends other authenticated users to `/access-denied`.
5. The payroll page's **Get Profile** button requests the current user profile from `https://dummyjson.com/auth/me`.
6. The reports resolver supplies sample report totals before the reports page is activated. The values are static and are emitted after a three-second delay.
7. The **Logout** button clears the saved token and role, then navigates to `/login`.

## HTTP interceptors

Both functional interceptors are registered in `src/app/app.config.ts`:

- `authInterceptor` adds the stored bearer token to requests for `https://dummyjson.com/auth/me`.
- `errorInterceptor` handles a `401` from that profile endpoint by clearing the local authentication state and navigating to `/login`. It rethrows the HTTP error for the caller to handle.

## Earlier routing examples

`src/app/app.routes.ts` and `src/app/app.html` also contain commented-out examples for employee query parameters, nested employee routes, and simpler eager/lazy-loading and authentication setups. They are learning examples only; the active configuration is the route table described above.
