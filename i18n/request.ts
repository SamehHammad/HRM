import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

// Allow readonly arrays as well
const hasLocale = (locales: readonly string[], locale: string): boolean =>
  locales.includes(locale);

export default getRequestConfig(async ({ requestLocale }) => {
  // May be undefined, so we provide a fallback
  const requested = (await requestLocale) ?? routing.defaultLocale;

  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
