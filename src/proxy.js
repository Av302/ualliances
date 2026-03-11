import { NextResponse } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;

const COUNTRY_LANGUAGE_MAP = {
  us: "en",
  sa: "ar",
  in: "en",
};

const DEFAULT_LANGUAGE = "en";
const DEFAULT_COUNTRY = "us"; // fallback if nothing detected

export function proxy(req) {
  const { pathname } = req.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);

  // Already has /country/locale
  if (segments.length >= 2) {
    const [country, locale] = segments;
    const res = NextResponse.next();

    res.cookies.set("country", country, { path: "/", maxAge: 31536000 });
    res.cookies.set("locale", locale, { path: "/", maxAge: 31536000 });

    return res;
  }

  // ---- Detect Country ----
  let country = req.cookies.get("country")?.value;

  if (!country) {
    // 🌍 Production geo detection
    const geoCountry = req.geo?.country?.toLowerCase();

    // 💻 Localhost fallback (you can change this for testing)
    const host = req.headers.get("host");

    if (host?.includes("localhost")) {
      country = "in"; // 👈 change to test different countries locally
    } else {
      country = geoCountry || DEFAULT_COUNTRY;
    }
  }

  // ---- Detect Language ----
  let locale = req.cookies.get("locale")?.value;

  if (!locale) {
    locale = COUNTRY_LANGUAGE_MAP[country] || DEFAULT_LANGUAGE;
  }

  const url = req.nextUrl.clone();
  url.pathname = `/${country}/${locale}`;

  const res = NextResponse.redirect(url);

  res.cookies.set("country", country, { path: "/", maxAge: 31536000 });
  res.cookies.set("locale", locale, { path: "/", maxAge: 31536000 });

  return res;
}

export const config = {
  matcher: "/((?!_next|api|.*\\..*).*)",
};