import { MediaQuery } from "svelte/reactivity";
import type { AccentColorMap, ColorSchemeType, NeutralColorMap, Theme } from "./types";

export let theme: Theme = undefined!

export function setTheme<T extends Theme>(t: T): T{
  theme = t;
  return t;
}

const systemSchemeTypeQuery = new MediaQuery("prefers-color-scheme: light");
const getSystemSchemeType: ()=>ColorSchemeType = ()=>systemSchemeTypeQuery.current ? "light" : "dark";
function getActiveColorSchemeType(): ColorSchemeType{
  if(theme.colors.type === "single") throw new Error("Checking active theme type on a single theme");
  const schemeType = theme.colors.selectedSchemeType;
  return schemeType === "system" ? getSystemSchemeType() : schemeType
}

export function getActiveNeutralColors(): NeutralColorMap{
  if(theme.colors.type === "single") return theme.colors.neutrals;
  return getActiveColorSchemeType() === "light" ? theme.colors.light : theme.colors.dark;
}
export function getActiveAccentColors(): AccentColorMap { return theme.colors.accents }