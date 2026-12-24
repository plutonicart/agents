/* Public deployment configuration. Never put API keys or credentials here.
   GitHub Pages intentionally has no backend. Configure relative same-origin
   endpoints only after deploying the corresponding authorized server routes.
   See CLAUDE_CONNECTION.md. */
window.CSTAR_CLAUDE_CONNECTION_CONFIG = Object.freeze({
  endpoint: null, // API connection status and explicit verification
  accountEndpoint: null, // independent identity/session status and sign-out
  accountSignInPath: null // registered Claude OAuth app start route
});
