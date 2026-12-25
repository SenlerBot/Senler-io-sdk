"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bearerToken = bearerToken;
exports.authorize = authorize;
function bearerToken(token) {
    return /^Bearer\s/i.test(token) ? token : 'Bearer ' + token;
}
/** Prefer the last scheme of the previous generator when several credentials exist. */
async function authorize(configuration, headers, alternatives) {
    const resolve = configuration.accessToken;
    if (!resolve)
        return;
    for (const [name, scopes] of alternatives) {
        const token = (await resolve(name, scopes))?.trim();
        if (!token)
            continue;
        headers.Authorization = bearerToken(token);
        return;
    }
}
