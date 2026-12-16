export const launch = "2027-01-01T00:00:00+03:00";
export const modes = ["PRE_LAUNCH", "LAUNCH", "POST_LAUNCH"];
export const mode = process.env.MODE || modes[0];
export const production = process.env.STAGE === "production";
export const domain = "https://esniva.com.tr";
export const groups: Record<string, string[]> = {
  platform: [
    "platform/storefront",
    "platform/catalog",
    "platform/security",
    "technology",
    "pricing",
  ],
  solutions: [
    "solutions/small-business",
    "solutions/growing-business",
    "solutions/retail",
    "solutions/b2b",
    "solutions/agencies",
    "solutions/enterprise",
  ],
  themes: [],
  developers: [
    "developers/documentation",
    "developers/integrations",
    "technology",
  ],
  resources: ["blog", "help", "changelog", "launch"],
  about: ["vision", "brand", "partners", "contact"],
};
export const system = /^(404|500|maintenance|form-error|form-success)$/;
