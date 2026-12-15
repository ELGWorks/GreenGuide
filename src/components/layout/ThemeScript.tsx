import { siteConfig } from "@/config/site";

/**
 * Runs before first paint so the page never flashes the wrong theme.
 * Order of preference: visitor's saved choice > client default in site.ts > device setting.
 */
export function ThemeScript() {
  const { default: def, storageKey } = siteConfig.theme;
  const code = `(function(){try{var s=localStorage.getItem(${JSON.stringify(storageKey)});var d=${JSON.stringify(
    def,
  )};var dark=s?s==="dark":d==="system"?matchMedia("(prefers-color-scheme: dark)").matches:d==="dark";var r=document.documentElement;r.classList.toggle("dark",dark);r.style.colorScheme=dark?"dark":"light"}catch(e){}})()`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
