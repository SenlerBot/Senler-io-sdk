"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAuthMiddleware = createAuthMiddleware;
const authorization_1 = require("./authorization");
/**
 * Fetch middleware that adds Bearer token and handles automatic refresh on 401.
 *
 * When a request returns 401 and refreshToken + clientId + clientSecret are present,
 * the middleware calls POST /api/apps/oauth/token with grant_type=refresh_token,
 * updates tokens, and retries the original request once.
 */
function createAuthMiddleware(options) {
    const { tokenState, basePath, onTokenRefreshed } = options;
    const fetchFn = options.fetchApi ?? fetch;
    let refreshPromise = null;
    return {
        pre: async (context) => {
            const headers = new Headers(context.init.headers);
            headers.set('Authorization', (0, authorization_1.bearerToken)(tokenState.accessToken));
            context.init.headers = headers;
            return context;
        },
        post: async (context) => {
            if (context.response.status !== 401 ||
                !tokenState.refreshToken ||
                !tokenState.clientId ||
                !tokenState.clientSecret) {
                return context.response;
            }
            // A late 401 may refer to a token that another request already renewed.
            const sent = new Headers(context.init.headers).get('Authorization');
            if (!refreshPromise && sent === (0, authorization_1.bearerToken)(tokenState.accessToken)) {
                refreshPromise = performRefresh(tokenState, basePath, fetchFn, onTokenRefreshed).finally(() => {
                    refreshPromise = null;
                });
            }
            await refreshPromise;
            const retryHeaders = new Headers(context.init.headers);
            retryHeaders.set('Authorization', (0, authorization_1.bearerToken)(tokenState.accessToken));
            return fetchFn(context.url, { ...context.init, headers: retryHeaders });
        },
    };
}
async function performRefresh(tokenState, basePath, fetchFn, onTokenRefreshed) {
    const response = await fetchFn(`${basePath}/api/apps/oauth/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            grant_type: 'refresh_token',
            client_id: tokenState.clientId,
            client_secret: tokenState.clientSecret,
            refresh_token: tokenState.refreshToken,
        }),
    });
    if (!response.ok) {
        throw new Error(`Token refresh failed: ${response.status}`);
    }
    const data = await response.json();
    tokenState.accessToken = data.access_token;
    tokenState.refreshToken = data.refresh_token;
    await onTokenRefreshed?.(data.access_token, data.refresh_token);
}
