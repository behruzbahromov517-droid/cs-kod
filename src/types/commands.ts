export type GameId = 'cs16' | 'cs2';

export type AccessLevel = 'normal' | 'cheats' | 'admin';

export interface CommandExample {
  value: string;
  meaning: string;
}

export interface CsCommand {
  id: string;
  game: GameId;
  command: string;
  category: string;
  shortUz: string;
  descriptionUz: string;
  defaultValue: string;
  access: AccessLevel;
  usageTipUz: string;
  examples: CommandExample[];
  counterpart?: string;
  tags: string[];
}

export interface CategoryMeta {
  id: string;
  label: string;
}

export interface CommandPreset {
  id: string;
  game: GameId;
  title: string;
  summary: string;
  commands: string[];
  note: string;
}

export interface ComparisonItem {
  id: string;
  topicUz: string;
  cs16Code: string;
  cs2Code: string;
  noteUz: string;
}
