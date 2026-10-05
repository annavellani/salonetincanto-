import { useEffect } from "react";

export function Seo({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | Salone T’Incanto`;
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute("content", description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    ogTitle?.setAttribute("content", `${title} | Salone T’Incanto`);
    const ogDescription = document.querySelector('meta[property="og:description"]');
    ogDescription?.setAttribute("content", description);
  }, [title, description]);
  return null;
}
