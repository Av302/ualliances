"use client";

import { useRouter, usePathname } from "next/navigation";

export default function LanguageSwitcher({ country, locale }) {
  const router = useRouter();
  const pathname = usePathname();

  const changeLang = (newLocale) => {
    const parts = pathname.split("/");
    parts[2] = newLocale; // /country/locale/...
    const newPath = parts.join("/");

    document.cookie = `locale=${newLocale}; path=/`;
    router.push(newPath);
  };

  return (
    <select
      value={locale}
      onChange={(e) => changeLang(e.target.value)}
      className="border px-2 py-1"
    >
      <option value="en">EN</option>
      <option value="ar">AR</option>
    </select>
  );
}
