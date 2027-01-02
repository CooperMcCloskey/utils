#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import type { Theme, ThemeChild } from "./types";
import { ObjectUtils } from "../../js/object.ts";

let [name, input, outDir] = process.argv.slice(2);

name ??= "theme"
input ??= "./src/lib/styling/theme.json"
outDir ??= path.dirname(input);

function loadTheme(): Theme{
  const inputPath = path.resolve(input);
  const json = fs.readFileSync(inputPath, "utf8");
  const theme: Theme | ThemeChild = JSON.parse(json)!; // either a full theme or a partial theme that extends a base
  if(!("extends" in theme)) return theme as Theme
  
  const {extends: _, ...childTheme} = {...theme};

  const basePath = path.resolve(import.meta.dirname, "..", theme.extends);
  const baseJson = fs.readFileSync(basePath, "utf8");
  const baseTheme = JSON.parse(baseJson);

  function merge(base: any, child: any): Theme{
  const merged = base
    if(typeof child === "object"){
      for(const key in child){
        const value = child[key] 
        merged[key] = (typeof value === "object" && base[key] !== undefined) ? merge(base[key], value) : value
      }
    }
    return merged
  }

  return merge(baseTheme, childTheme);
}

const theme: Theme = loadTheme();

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
  const light = formatCssVars(ObjectUtils.mapValues(theme.colors.light, (k)=>`var(--light-${kebab(k)})`), "", "    ")
  const dark = formatCssVars(ObjectUtils.mapValues(theme.colors.dark, (k)=>`var(--dark-${kebab(k)})`), "", "    ")
  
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
export const ${name} = ${JSON.stringify(theme, null, 2)} as const satisfies Theme & Record<string, unknown>;
`

fs.writeFileSync(path.join(outDir, `theme.css`), cssOutput);
fs.writeFileSync(path.join(outDir, `theme.ts`), jsOutput);
