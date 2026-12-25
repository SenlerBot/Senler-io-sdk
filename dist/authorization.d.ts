import type { Configuration, HTTPHeaders } from './generated/runtime';
export declare function bearerToken(token: string): string;
type Scheme = [name: string, scopes: string[]];
/** Prefer the last scheme of the previous generator when several credentials exist. */
export declare function authorize(configuration: Configuration, headers: HTTPHeaders, alternatives: Scheme[]): Promise<void>;
export {};
