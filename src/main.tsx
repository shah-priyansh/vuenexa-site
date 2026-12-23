import "./globals.css";
import "@/generated/hover.css";
import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./routes";

// No route defines a loader, so all static loader data is null. Pre-seed an
// empty manifest so vite-react-ssg's per-route loaders skip the runtime
// `static-loader-data-manifest-<hash>.json` fetch. Without this, a stale HTML
// served after a redeploy requests an old-hash file that no longer exists; this
// Apache host answers missing files with the index.html SPA fallback (200
// text/html), and `.json()` on that HTML throws "Unexpected token '<'", blanking
// the site. Guarded to the browser (`window` is undefined during pre-render).
if (typeof window !== "undefined") {
  (window as Window & { __VITE_REACT_SSG_STATIC_LOADER_MANIFEST__?: unknown })
    .__VITE_REACT_SSG_STATIC_LOADER_MANIFEST__ ??= {};
}

// The router only knows clean paths, so opening a page by its file address
// (/privacy/index.html) would show "404 Not Found". Drop the file name first.
if (typeof window !== "undefined") {
  const { pathname, search, hash } = window.location;
  if (pathname.endsWith("/index.html")) {
    const clean = pathname.slice(0, -"index.html".length);
    window.history.replaceState(null, "", clean + search + hash);
  }
}

// vite-react-ssg entry: pre-renders each route to static HTML at build time and
// hydrates on the client. `createRoot` is the contract vite-react-ssg looks for.
export const createRoot = ViteReactSSG({ routes });
