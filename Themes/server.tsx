import { renderToString } from "react-dom/server";
import { resolveApp } from "./app";
export async function render(href: string) {
  return renderToString(await resolveApp(href));
}
