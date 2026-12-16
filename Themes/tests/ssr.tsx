import { renderToString } from "react-dom/server";
import { Store } from "../themes/shared/Store";
import type { Theme } from "../themes/registry";
import type { Settings } from "../themes/shared/settings";
export function ssr(
  theme: Theme,
  tenant: string,
  href: string,
  settings: Settings,
) {
  return renderToString(
    <Store
      theme={theme}
      tenant={tenant}
      href={href}
      settings={settings}
      origin={"https://" + tenant.toLowerCase() + ".example.invalid"}
    />,
  );
}
