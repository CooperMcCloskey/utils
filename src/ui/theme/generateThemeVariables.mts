import fs from "node:fs";
import path from "node:path";
import type { Theme } from "./types";

let [name, input, outDir] = process.argv.slice(2);

name ??= "theme"
input ??= "./src/ui/theme/defaultTheme.json";
outDir ??= "./src/ui/styling";

//TODO: Remove
function mapValues<K extends string, V, U>(obj: Record<K, V>, f: (v: V, k: K) => U): Record<K, U> {
  return Object.fromEntries((Object.entries(obj) as [K, V][]).map(([k, v]) => [k, f(v, k)])) as Record<K, U>;
}

const inputPath = path.resolve(input);

const json = fs.readFileSync(inputPath, "utf8");
const theme: Theme = JSON.parse(json) 

function kebab(key: string){ return key.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase() }
function camel(s: string){ return s.replace(/[-_ ]+(\w)/g, (_, c) => c.toUpperCase()) }

function formatCssVars(obj: Record<string, string>, prefix: string = "", indent: string = "  "){ return Object.entries(obj).map(([key, value])=>`${indent}--${prefix == "" ? "" : prefix + "-"}${kebab(key)}: ${value};`).join("\n") }

let cssOutput = 
`/* Generated from ${input}*/
:root {
`;

if(theme.colors.type === "single") cssOutput += formatCssVars(theme.colors.neutrals);
else {
  cssOutput += formatCssVars(theme.colors.light, "light") + "\n\n";
  cssOutput += formatCssVars(theme.colors.dark, "dark")  + "\n\n";
}
cssOutput += formatCssVars(theme.colors.accents) + "\n";

cssOutput += "}\n"

if(theme.colors.type === "split"){
  const light = formatCssVars(mapValues(theme.colors.light, (_, k)=>`var(--light-${kebab(k)})`), "", "    ")
  const dark = formatCssVars(mapValues(theme.colors.dark, (_, k)=>`var(--dark-${kebab(k)})`), "", "    ")
  
  //------
  cssOutput += 
`
@media (prefers-color-scheme: light) {
  :root {
${light}
  }
}
@media (prefers-color-scheme: dark) {
  :root {
${dark}
  }
}
`
  //-------
}

const jsOutput = 
`/* Generated from ${input}*/
import type { Theme } from "utils/ui";
export const ${name}: Theme = ${json.trim()} as const;
`

fs.writeFileSync(path.join(outDir, `theme.css`), cssOutput);
fs.writeFileSync(path.join(outDir, `theme.ts`), jsOutput);
