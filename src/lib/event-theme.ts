import type React from "react";

export interface EventPaletteDefinition {
  id: string;
  name: string;
  primary: string;
  primaryDark: string;
  secondary: string;
  accent: string;
}

export interface EventTypographyDefinition {
  id: "serif" | "sans" | "italic";
  label: string;
  tag: string;
  typographyName: string;
  sample: string;
  fontFamily: string;
  fontStyle: "normal" | "italic";
  textTransform?: "uppercase" | "none";
}

export const EVENT_PALETTES: EventPaletteDefinition[] = [
  {
    id: "vino",
    name: "Vino Editorial",
    primary: "#8B162B",
    primaryDark: "#721223",
    secondary: "#FFFFFF",
    accent: "#EAD79D",
  },
  {
    id: "ciruela",
    name: "Ciruela & Rosa",
    primary: "#3d003e",
    primaryDark: "#2a002b",
    secondary: "#FFFFFF",
    accent: "#ff7b7b",
  },
  {
    id: "malva",
    name: "Malva & Lavanda",
    primary: "#5d3f4f",
    primaryDark: "#462e3b",
    secondary: "#FFFFFF",
    accent: "#a3a3c2",
  },
  {
    id: "marino",
    name: "Azul Marino",
    primary: "#1c2e4a",
    primaryDark: "#132035",
    secondary: "#FFFFFF",
    accent: "#757ea1",
  },
  {
    id: "arena",
    name: "Arena & Oro",
    primary: "#8b8575",
    primaryDark: "#6e695c",
    secondary: "#FFFFFF",
    accent: "#d2c29d",
  },
  {
    id: "olivo",
    name: "Verde Olivo",
    primary: "#4a5d3f",
    primaryDark: "#384730",
    secondary: "#FFFFFF",
    accent: "#cbd5e1",
  },
];

// Additional legacy hex palettes for backwards compatibility
const LEGACY_PALETTES: EventPaletteDefinition[] = [
  {
    id: "terracota",
    name: "Terracota Rosé",
    primary: "#8c4d41",
    primaryDark: "#6f3a30",
    secondary: "#FFFFFF",
    accent: "#ffdad3",
  },
  {
    id: "oro",
    name: "Oro Champán",
    primary: "#9E8C34",
    primaryDark: "#7d6e26",
    secondary: "#FFFFFF",
    accent: "#f9e381",
  },
  {
    id: "ebano",
    name: "Negro Ébano",
    primary: "#1e1e1e",
    primaryDark: "#0f0f0f",
    secondary: "#FFFFFF",
    accent: "#d2c29d",
  },
];

export const EVENT_TYPOGRAPHIES: EventTypographyDefinition[] = [
  {
    id: "serif",
    label: "Clásica Serif",
    tag: "Editorial Serif",
    typographyName: "Playfair Display",
    sample: "Sofía & Mateo",
    fontFamily: 'var(--font-serif), "Playfair Display", Georgia, serif',
    fontStyle: "normal",
    textTransform: "none",
  },
  {
    id: "sans",
    label: "Moderna Sans",
    tag: "Modern Sans",
    typographyName: "Montserrat",
    sample: "SOFÍA & MATEO",
    fontFamily: 'var(--font-sans), "Montserrat", sans-serif',
    fontStyle: "normal",
    textTransform: "uppercase",
  },
  {
    id: "italic",
    label: "Editorial Cursiva",
    tag: "Romántica Cursiva",
    typographyName: "Playfair Display Italic",
    sample: "Sofía & Mateo",
    fontFamily: 'var(--font-serif), "Playfair Display", Georgia, serif',
    fontStyle: "italic",
    textTransform: "none",
  },
];

export function resolvePaletteByColor(
  primaryColor?: string
): EventPaletteDefinition {
  if (!primaryColor) return EVENT_PALETTES[0];
  const normalized = primaryColor.trim().toLowerCase();
  const match = [...EVENT_PALETTES, ...LEGACY_PALETTES].find(
    (p) => p.primary.toLowerCase() === normalized
  );
  if (match) return match;
  return {
    id: "custom",
    name: "Personalizada",
    primary: primaryColor,
    primaryDark: primaryColor,
    secondary: "#FFFFFF",
    accent: "#EAD79D",
  };
}

export function resolvePaletteById(paletteId?: string): EventPaletteDefinition {
  return (
    EVENT_PALETTES.find((p) => p.id === paletteId) || EVENT_PALETTES[0]
  );
}

export function resolveTypography(
  typography?: string
): EventTypographyDefinition {
  if (!typography) return EVENT_TYPOGRAPHIES[0];
  const lower = typography.trim().toLowerCase();

  if (lower.includes("italic") || lower.includes("cursiv")) {
    return EVENT_TYPOGRAPHIES[2];
  }
  if (
    lower.includes("montserrat") ||
    lower.includes("franklin") ||
    lower.includes("sans")
  ) {
    return EVENT_TYPOGRAPHIES[1];
  }
  if (lower.includes("literata")) {
    return {
      id: "serif",
      label: "Literata",
      tag: "Humanist Classic",
      typographyName: "Literata",
      sample: "Sofía & Mateo",
      fontFamily: 'var(--font-literata), "Literata", Georgia, serif',
      fontStyle: "normal",
      textTransform: "none",
    };
  }
  if (lower.includes("alex") || lower.includes("script") || lower.includes("bristol")) {
    return {
      id: "italic",
      label: "Script Editorial",
      tag: "Caligrafía",
      typographyName: "Alex Brush",
      sample: "Sofía & Mateo",
      fontFamily: 'var(--font-script), "Alex Brush", cursive',
      fontStyle: "normal",
      textTransform: "none",
    };
  }
  return EVENT_TYPOGRAPHIES[0];
}

export function resolveTypographyById(
  fontId?: "serif" | "sans" | "italic"
): EventTypographyDefinition {
  return (
    EVENT_TYPOGRAPHIES.find((f) => f.id === fontId) || EVENT_TYPOGRAPHIES[0]
  );
}

export function getEventThemeVars(
  primaryColor?: string,
  typography?: string
): {
  palette: EventPaletteDefinition;
  typo: EventTypographyDefinition;
  containerStyle: React.CSSProperties;
  headingStyle: React.CSSProperties;
} {
  const palette = resolvePaletteByColor(primaryColor);
  const typo = resolveTypography(typography);

  const containerStyle = {
    "--color-primary": palette.primary,
    "--color-primary-container": palette.primaryDark,
    "--color-accent-gold": palette.accent,
    "--primary": palette.primary,
    "--primary-container": palette.primaryDark,
    "--accent-gold": palette.accent,
  } as React.CSSProperties;

  const headingStyle: React.CSSProperties = {
    fontFamily: typo.fontFamily,
    fontStyle: typo.fontStyle,
    textTransform: typo.textTransform === "uppercase" ? "uppercase" : undefined,
  };

  return { palette, typo, containerStyle, headingStyle };
}

