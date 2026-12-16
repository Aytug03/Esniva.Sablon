import { mkdir, copyFile } from "node:fs/promises";
import { ids } from "./qa-utils.mjs";
for (const id of ids) {
  const folder = "public/previews/" + id;
  await mkdir(folder, { recursive: true });
  for (const name of ["desktop-home.jpg", "mobile-home.jpg"])
    await copyFile("themes/" + id + "/previews/" + name, folder + "/" + name);
}
