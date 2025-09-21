/** Interface for storing color history with theme name */
export interface ColorHistory {
  /** Primary color in hex format */
  primary: string;
  /** Accent color in hex format */
  accent: string;
  /** Warning color in hex format */
  warn: string;
  /** User-defined name for the theme */
  themeName: string;
}

/** Interface for theme color configuration */
export interface ITheme {
  /** Primary color in hex format */
  primary: string;
  /** Accent color in hex format */
  accent: string;
  /** Warning color in hex format */
  warn: string;
}

/** Enumeration of available theme schemes */
export enum ThemeScheme {
  Light = 'theme-light',
  Dark = 'theme-dark',
  ColorScheme = 'theme-color-scheme',
}

/** Interface for drag position coordinates */
export interface DragPosition {
  /** X coordinate position */
  x: number;
  /** Y coordinate position */
  y: number;
}

/** Default primary color for Material Design theme */
export const PRIMARY_COLOR = '#1a237e';

/** Default accent color for Material Design theme */
export const ACCENT_COLOR = '#198754';

/** Default warning color for Material Design theme */
export const WARN_COLOR = '#dc3545';
