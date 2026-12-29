import { useEffect } from "react";

function setMeta(selector: string, attr: string, key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function useSeo(
  title: string,
  description: string,
  options?: { exactTitle?: boolean; keyword?: string; author?: string; category?: string },
) {
  useEffect(() => {
    const full = options?.exactTitle ? title : title.includes("ZERVV") ? title : `${title} | ZERVV`;
    document.title = full;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", full);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    if (options?.keyword) setMeta('meta[name="keywords"]', "name", "keywords", options.keyword);
    if (options?.author) setMeta('meta[name="author"]', "name", "author", options.author);
    if (options?.category) setMeta('meta[name="article:section"]', "name", "article:section", options.category);
  }, [title, description, options?.exactTitle, options?.keyword, options?.author, options?.category]);
}