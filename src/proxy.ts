import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

/**
 * Locale routing. Next 16 names the middleware entry `proxy.ts`; next-intl's
 * middleware detects the locale from the URL prefix, sets the request locale
 * (used by `src/i18n/request.ts` and `setRequestLocale`) and redirects `/` to a
 * detected locale.
 */
export default createMiddleware(routing);

export const config = {
	// Skip Next.js internals, API routes and static files.
	matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
