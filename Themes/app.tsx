import { loaders, isTheme } from "./themes/registry";
export async function resolveApp(href: string) {
  const id = href.split(/[/?]/)[1];
  if (isTheme(id)) {
    const [{ default: theme }, { Store }] = await Promise.all([
      loaders[id](),
      import("./themes/shared/Store"),
    ]);
    return <Store theme={theme} tenant={"preview-" + id} href={href} />;
  }
  const { default: Showcase } = await import("./showcase/Showcase");
  return <Showcase />;
}
