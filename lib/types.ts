export type Occasion = "marriage" | "reception" | "birthday" | "death";
export type Religion = "hindu" | "muslim" | "buddhist" | "jain";
export type CardLang = "en" | "hi" | "both";
export type UiLang = "en" | "hi";

export interface InviteContent {
  name1: string; // bride / birthday person / departed / couple name 1
  name2: string; // groom (marriage, reception)
  family1: string; // bride's parents / parents / family
  family2: string; // groom's parents
  hosts: string; // "invited by" / with best compliments from
  message: string;
  age: string; // birthday age
  dob: string; // death: date of birth
  dod: string; // death: date of passing
  mainDate: string; // yyyy-mm-dd
  mainTime: string; // free text, e.g. 7:00 PM
  venueName: string;
  venueAddress: string;
  mapUrl: string;
  rsvp: string;
}

export interface InviteFunction {
  name: string;
  date: string; // yyyy-mm-dd
  time: string;
  venueName: string;
  venueAddress: string;
  mapUrl: string;
  dressCode: string;
}

export interface InvitePhoto {
  dataUrl: string;
  role: "hero" | "gallery";
}

export interface InviteTheme {
  palette?: string; // colour theme id (lib/themes.ts); empty = template colours
  background?: string; // background pattern id; empty = template default
  nameStyle?: string; // "foil" | "shadow" | "plain"; empty = template default
}

export interface InviteData {
  templateId: string;
  occasion: Occasion;
  religion: Religion;
  language: CardLang;
  theme: InviteTheme;
  content: InviteContent;
  functions: InviteFunction[];
  photos: InvitePhoto[];
}

export const emptyContent: InviteContent = {
  name1: "",
  name2: "",
  family1: "",
  family2: "",
  hosts: "",
  message: "",
  age: "",
  dob: "",
  dod: "",
  mainDate: "",
  mainTime: "",
  venueName: "",
  venueAddress: "",
  mapUrl: "",
  rsvp: "",
};

export const emptyFunction: InviteFunction = {
  name: "",
  date: "",
  time: "",
  venueName: "",
  venueAddress: "",
  mapUrl: "",
  dressCode: "",
};
