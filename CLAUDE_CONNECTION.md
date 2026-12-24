# R081 — Claude account, connection UI and deployment contract

## Current prototype

One profile icon and one modal serve both Research Agent and Omics Agent. The dot and status labels use four states: Not connected (gray), Connecting / Checking / Disconnecting (amber), Connected (green), and Connection error (red). The status is textual and color-coded. Connect with API, Check connection, and Disconnect (with confirmation) work inside the dialog. Personal Claude account and Claude API are independent sections. Explicit links open the official Claude account or Console in another tab without leaving the cSTAR workspace. A backend is **not configured** in this GitHub Pages archive, so Connect with API shows setup requirements; it makes no provider request, takes no credential and does not display a simulated successful connection. Opening Claude does not sign in to cSTAR.

The connection is separate from the source catalog, document analysis, search and token meter. All scientific analysis controls still perform the original demo operations. A connected status alone does not mean Analyze or Find studies have been connected to live Claude. The existing token meter remains illustrative.

## Future server integration

Set only the public relative endpoint in `claude-connection-config.js`, for example `/api/claude/connection`, when deploying an authenticated same-origin backend. The static GitHub Pages host by itself cannot serve this endpoint. Use a server/reverse proxy sharing the application's origin, or deliberately design a trusted cross-origin adapter in a later revision with the necessary CSP, CORS and authentication changes. The current controller intentionally rejects cross-origin endpoints, credential-bearing URLs, query strings, and non-HTTPS production URLs. HTTP is allowed solely on loopback for local development.

API keys or service credentials belong on the backend, in its secret manager or protected environment. **Never** add a key, password, OAuth token or secret to the repository, configuration script, HTML, browser storage, request body, connection response, or browser logs. Set up the provider access through Claude Console or the supported organization-level mechanism. Sign-in to the consumer Claude web app is not a verified API connection. Claude API billing is separate from the static demo's illustrative token meter.

The application calls an authenticated connection endpoint with session cookies (`credentials: same-origin`). Backend requirements: authenticate and authorize the relevant user/organization/workspace, enforce same-origin/CSRF protections for state-changing requests, apply timeouts and rate limits, scope stored status to the authorized session, redact sensitive errors, and return no credentials. For a real successful verification, the server must first actually establish authorization and verify access to the intended Claude API service/model through its supported SDK, not simply check for a nonempty key. Make any potentially billable verification request only on explicit Connect with API or Check connection; GET reads the server's previously established verification status without automatically launching a billable model call. No document, prompt, or search parameters are sent in these connection requests.

### Protocol

- `GET` endpoint: read the current authenticated session's verified connection state; no billable API probe. The client calls this on startup and dialog open when configured.
- `POST` endpoint body: `{"format":"cstar-claude-connection-v1","action":"connect"}` — establish and actually verify the connection for the authenticated session.
- `POST` with `"action":"verify"` — explicitly recheck access/refresh proof.
- `POST` with `"action":"disconnect"` — end/invalidate this session's cSTAR connection. Do not delete uploaded documents or saved analyses, or revoke organization credentials indiscriminately. Handle active jobs explicitly in the future backend.

Use HTTP success with JSON and the following response format only:

```json
{
  "format": "cstar-claude-connection-v1",
  "provider": "anthropic",
  "status": "connected",
  "verified": true,
  "verifiedAt": "<UTC ISO-8601 time of successful real verification>",
  "model": "<optional verified model identifier>"
}
```

For a disconnected state use `"status":"disconnected","verified":false` and optionally `"setupRequired":true`. For failed or unauthorized operations use an appropriate non-success HTTP status or an explicit error response; the frontend displays a generic safe error, not raw server data. After disconnect, return a confirmed disconnected state. The frontend rejects missing or expired verified timestamps, wrong provider/format, unverified connected replies and disconnect replies that still report connected. Verification expires after five minutes by default, after which the status turns gray until rechecked. This freshness threshold is a prototype design decision, not an Anthropic requirement.

The shared read-only integration seam `window.CSTAR_CLAUDE_CONNECTION.getState()` exposes only status, connection labels, verified timestamp, and optional model (no credentials). `.status()` reads server status; `.check()` explicitly requests verification.

## Next stage

Supply and deploy the real backend, verify both connection and error paths against a real authorized account, wire the closed-corpus document analysis and external discovery request contracts separately to the live service, and replace simulated token accounting with backend-reported usage. Never mark analysis Complete based on connectivity alone.

## Personal account sign-in (independent from execution)

Official Sign in with Claude is an identity feature, not access to a consumer subscription or the Claude API. The prototype deliberately does not collect web-session credentials, cookies, passwords or Claude.ai tokens. See the [official sign-in guidance](https://platform.claude.com/docs/en/manage-claude/oauth-apps/sign-in-with-claude) and [account help](https://support.claude.com/en/articles/19079089-use-your-claude-account-to-sign-in-to-other-apps).

To enable verified sign-in to cSTAR, register the official OAuth application with Anthropic, add its appropriate test user and exact redirect URL, and implement the approved authorization code flow with PKCE and state validation in a secure same-origin backend. Configure the public relative `accountSignInPath` and `accountEndpoint` only after deploying these routes. The former begins the official authorization flow in a new tab; the latter reads the current authenticated cSTAR session. The user completes consent on Anthropic's own site and returns to a safe completion page. Check sign-in (or focusing the still-open cSTAR dialog) refreshes this session state. The browser never receives provider OAuth tokens. All tokens and any secrets remain server-side; validate session, issuer, audience, scopes, redirect URI and state; use secure session cookies, CSRF defenses, and rate limits. The backend must use the official identity flow, not consumer credentials to route API requests.

Account endpoint protocol (`cstar-claude-account-v1`):
- GET: return the authenticated cSTAR session's identity state; do not make a billable inference request.
- POST `{"format":"cstar-claude-account-v1","action":"signout"}`: end the cSTAR session and invalidate its authorization state; do not delete the user's actual Claude account, data or saved analyses. Return confirmed signed-out state.
- Valid signed-in response: `{"format":"cstar-claude-account-v1","provider":"anthropic","status":"signed-in","authenticated":true,"name":"Optional consented display name"}`.
- Valid signed-out response: `{"format":"cstar-claude-account-v1","provider":"anthropic","status":"signed-out","authenticated":false}`.
- Return errors without any credentials. Do not mark the agent available based on the sign-in response. On sign-out, cSTAR refreshes API connectivity independently; backend authorization must deny any access that depends on the invalidated session.
- The API status indicator is unchanged; a verified identity colors the profile symbol blue, never the API status dot green.

Both account routes and the API route default to null. The static demo can open the user's official account and Console, but cannot verify their identity, run Claude, charge a subscription, or report live usage. An organizational deployment may separately implement approved Linked billing or server-side API credentials. For an initial personal test, run the prepared scientific request manually in official Claude/Claude Code, or configure and test a real API backend with explicit spending and request limits before wiring live analysis. Subscribing to Claude alone will not enable an API-backed cSTAR run.
