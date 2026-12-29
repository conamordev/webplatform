import { EventData, Gift } from "@/lib/auth-context";

export type BuilderTab = "info" | "hosts" | "web-details" | "gifts";

export interface HostMember {
  id: string;
  name: string;
  email: string;
  role: string;
  permission: "Acceso Total" | "Editar / Gestionar" | "Solo Lectura";
  isOwner?: boolean;
}

export interface ColorPaletteOption {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
}

export interface FontStyleOption {
  id: "serif" | "sans" | "italic";
  label: string;
  typographyName: string;
}

export interface CelebrationOption {
  type: EventData["type"];
  label: string;
  defaultCover: string;
  defaultRole1: string;
  defaultRole2: string;
  roleOptions: string[];
  placeholder1: string;
  placeholder2: string;
}

export interface EventDraft {
  type: EventData["type"];
  displayTitle: string;
  city: string;
  locationName: string;
  address: string;
  addressReference: string;
  date: string; // ISO YYYY-MM-DD
  time: string; // HH:mm
  noDateYet: boolean;
  role1: string;
  person1: string;
  isPerson1Me: boolean;
  role2: string;
  person2: string;
  isPerson2Me: boolean;
  coverImage: string;
  mapImage: string;
  dressCodeType: string;
  dressCodeNotes: string;
  dressCodeImage: string;
  story: string;
  paletteId: string;
  fontId: FontStyleOption["id"];
  commissionPayer: "guests" | "hosts";
  hosts: HostMember[];
  gifts: Gift[];
}

export const DEFAULT_COVER_STITCH =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBnPKEBZ82RtLm6dL7dyUPciKRP7Fv7Zt12VTOPQTmFlKGLu9qtvMg35xkXsn466pZ2lvWIPX2U4rpxY5a2vHfYQDHI3i9k5WMg9OSo592nsXr87E78P-aATieOGnf4AxpyNTeWbfoWPWkUA47CDbr9F9CtjLObvBmQ_x9ez23_SA-Du1Eh3tvwUc6vjOcsNbFW6_QnDfGnZyeUyn_7BM8KVrOe1e6pDltA2C-Y8UV8EtKsccqTxF63NM4zQOPvVQbnah41y3EeYyE";

export const DEFAULT_DRESS_CODE_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC5rAN-nMXdYd_9-JV3tT4jPxVgSGMORWk7jgsyovTad1U-8lvEuCPIVNxy3X50hr8FIgOi969buGZNOwI-EbjvNZayq5kyJxqqXrYLGa2epN7Vp5o3NO16X0J_L-yMnPj8o7KUOrOBccPKadD3C4XQn_u8PdFr4ocrM-vhDpCIw0Ega8Pp51uv1E0Q16UxmRCuCclNJlwR7dk5uX4sc-0yM1xvstul_BT3h3mBsEUdnQGES8gyW0cW6D4ld003n8G3-bhlwLpiS18";

export const DEFAULT_MAP_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA16RdhwI01TZx45pSqE6dg9H0p3NExaoepUwXRwAvQiaXaFtsBFvWIYyc1lXRTMLhrBKgtVMv6fg-TL7u1BpsJ8OwJQHnpOizWh0WD7OvK3aEskmR3KPVghPr5g87nA3WWLsudldd-bE43ooII957PGICvz-YH2non6XaXeyk7bmta9jv4RZFd12XXXDW7TA4B4pr1kv43o1XZixQDrpdJJ3OlJ2jpfR8uWtC4wl_r7O335sjP9XxVrnFf9e2XvFB00BVOCb0PS4g";

export const DEFAULT_GIFT_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB3dU4Qdq63JLj4N34urRQmDNcltFFROztauLf8InARRFZo-44uESBc2Z-1F0MH-9IToji7uoC7KmarHvtus25Ul8-2W3AhnSvH84T2FVPI6oxNN8OCoI6woZZ2u8Y1xWFpywLyMPCo9WZpn0uqRZonfgBlG_5ovKQLk4IbcKOUfe5BchqyIPM2FRBrLjbZ0woQIVxxc1u2bfHIv9hztBt3rkox3gozqC9dtropsL8PT5ui9Rciq-ht3Q2wou0LoHG0uCD7UPzED2M";

export const COLOR_PALETTES: ColorPaletteOption[] = [
  { id: "vino", name: "Vino Editorial", primary: "#8B162B", secondary: "#FFFFFF", accent: "#EAD79D" },
  { id: "ciruela", name: "Ciruela & Rosa", primary: "#3d003e", secondary: "#FFFFFF", accent: "#ff7b7b" },
  { id: "malva", name: "Malva & Lavanda", primary: "#5d3f4f", secondary: "#FFFFFF", accent: "#a3a3c2" },
  { id: "marino", name: "Azul Marino", primary: "#1c2e4a", secondary: "#FFFFFF", accent: "#757ea1" },
  { id: "arena", name: "Arena & Oro", primary: "#8b8575", secondary: "#FFFFFF", accent: "#d2c29d" },
  { id: "olivo", name: "Verde Olivo", primary: "#4a5d3f", secondary: "#FFFFFF", accent: "#cbd5e1" },
];

export const FONT_OPTIONS: FontStyleOption[] = [
  { id: "serif", label: "Clásica Serif", typographyName: "Playfair Display" },
  { id: "sans", label: "Moderna Sans", typographyName: "Montserrat" },
  { id: "italic", label: "Editorial Cursiva", typographyName: "Playfair Display Italic" },
];

export const CELEBRATION_OPTIONS: CelebrationOption[] = [
  {
    type: "Boda",
    label: "¡Nuestra boda!",
    defaultCover: DEFAULT_COVER_STITCH,
    defaultRole1: "Novio",
    defaultRole2: "Novia",
    roleOptions: ["Novio", "Novia", "Anfitrión"],
    placeholder1: "Ej. José Luis",
    placeholder2: "Ej. Erika",
  },
  {
    type: "Baby Shower",
    label: "¡Nuestro Baby Shower!",
    defaultCover:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=2000&q=80",
    defaultRole1: "Mamá",
    defaultRole2: "Papá",
    roleOptions: ["Mamá", "Papá", "Bebé", "Anfitrión"],
    placeholder1: "Ej. Sofía",
    placeholder2: "Ej. Mateo",
  },
  {
    type: "Cumpleaños",
    label: "Cumpleaños",
    defaultCover:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=2000&q=80",
    defaultRole1: "Cumpleañero",
    defaultRole2: "Co-Anfitrión",
    roleOptions: ["Cumpleañero", "Cumpleañera", "Anfitrión", "Co-Anfitrión"],
    placeholder1: "Ej. Camila",
    placeholder2: "Ej. Familia Fernández (opcional)",
  },
  {
    type: "Bautizo",
    label: "Bautizos",
    defaultCover:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2000&q=80",
    defaultRole1: "Festejado",
    defaultRole2: "Padrinos / Padres",
    roleOptions: ["Festejado", "Festejada", "Padrinos / Padres", "Anfitrión"],
    placeholder1: "Ej. Valentina",
    placeholder2: "Ej. Fam. Morales",
  },
  {
    type: "Aniversario",
    label: "Aniversarios",
    defaultCover:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=2000&q=80",
    defaultRole1: "Esposo",
    defaultRole2: "Esposa",
    roleOptions: ["Esposo", "Esposa", "Pareja", "Anfitrión"],
    placeholder1: "Ej. Alejandro",
    placeholder2: "Ej. Mariana",
  },
  {
    type: "Graduación",
    label: "Graduaciones",
    defaultCover:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=2000&q=80",
    defaultRole1: "Graduado",
    defaultRole2: "Familia / Co-Anfitrión",
    roleOptions: ["Graduado", "Graduada", "Familia / Co-Anfitrión", "Anfitrión"],
    placeholder1: "Ej. Diego",
    placeholder2: "Ej. Familia López (opcional)",
  },
  {
    type: "Otro",
    label: "Otra celebración",
    defaultCover:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=2000&q=80",
    defaultRole1: "Anfitrión",
    defaultRole2: "Co-Anfitrión",
    roleOptions: ["Anfitrión", "Co-Anfitrión", "Festejado", "Organizador"],
    placeholder1: "Ej. Andrea",
    placeholder2: "Ej. Carlos (opcional)",
  },
];

const SPANISH_MONTHS = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

export function formatIsoDateToSpanish(iso: string): string {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return iso;
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  const month = SPANISH_MONTHS[monthIdx];
  return month ? `${day} de ${month}, ${year}` : iso;
}

export function resolveInitialType(raw: string | null): EventData["type"] {
  if (!raw) return "Boda";
  const match = CELEBRATION_OPTIONS.find(
    (opt) => opt.type.toLowerCase() === raw.toLowerCase()
  );
  return match ? match.type : "Boda";
}

