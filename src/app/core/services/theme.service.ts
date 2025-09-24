import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { MATERIAL_VARIABLES_CSS_TEMPLATE } from '../../shared/constants/material-variables-template';
import { ITheme, ThemeScheme } from '../../shared/models/theme.models';
import { CUSTOM_THEME_MATERIAL_VARIABLES_ID } from './constansts/common.const';

/**
 * Service for managing Angular Material theme schemes and custom color palettes
 * Handles light, dark, and custom color scheme themes with dynamic CSS injection
 */
@Injectable({
	providedIn: 'root',
})
export class ThemeService {
	/** Angular renderer for DOM manipulation */
	private renderer: Renderer2;
	
	/** Currently active theme scheme */
	private currentThemeScheme: ThemeScheme = ThemeScheme.ColorScheme;

	constructor(rendererFactory: RendererFactory2) {
		this.renderer = rendererFactory.createRenderer(null, null);
	}

	/**
	 * Validates if a string is a valid ThemeScheme enum value
	 * @param theme - String to validate
	 * @returns True if valid ThemeScheme, false otherwise
	 */
	private isValidThemeScheme(theme: string | null): theme is ThemeScheme {
		return Object.values(ThemeScheme).includes(theme as ThemeScheme);
	}

	/**
	 * Initializes theme scheme from localStorage or uses default
	 * Applies the theme to the document body
	 * @memberof ThemeService
	 */
	initThemeScheme() {
		const storedTheme = localStorage.getItem('theme');
		if (this.isValidThemeScheme(storedTheme)) {
			this.currentThemeScheme = storedTheme;
		}
		this.updateThemeScheme(this.currentThemeScheme);
	}

	/**
	 * Updates the current theme scheme and applies it to the document
	 * Removes old theme classes and adds new one, loads CSS variables
	 * @param theme - The theme scheme to apply
	 */
	updateThemeScheme(theme: ThemeScheme) {
		this.currentThemeScheme = theme;
		localStorage.setItem('theme', theme);

		// Remove all theme classes
		this.renderer.removeClass(document.body, ThemeScheme.Light);
		this.renderer.removeClass(document.body, ThemeScheme.Dark);
		this.renderer.removeClass(document.body, ThemeScheme.ColorScheme);

		// Add the new theme class
		this.renderer.addClass(document.body, theme);

		// Always ensure material variables CSS is loaded for proper theming
		// this.loadMaterialVariablesCSS();

		// Apply default theme colors based on theme scheme
		// this.applyDefaultThemeColors(theme);
	}

	/**
	 * Gets the currently active theme scheme
	 * @returns Current ThemeScheme enum value
	 */
	getCurrentTheme(): ThemeScheme {
		return this.currentThemeScheme;
	}

	/** Default accent and warn colors for palette generation */
	private readonly defaultColors = {
		accent: '#198754',
		warn: '#dc3545',
	};

	/** Current material variables style element */
	private materialVariablesStyle: HTMLStyleElement | null = null;

	/**
	 * Applies custom theme colors to Material Design components
	 * Validates colors and generates CSS variables for theming
	 * @param themeColors - Theme configuration with primary, accent, and warn colors
	 * @returns True if theme applied successfully, false otherwise
	 */
	public applyThemeByColors(themeColors: ITheme | null): boolean {
		try {
			const theme = this.extractAndValidateThemeColor(themeColors);

			if (!theme) {
				console.error(
					'Invalid color or No theme configuration provided, using default theme'
				);
				this.removeMaterialVariablesCSS();
				return false;
			}

			this.loadMaterialVariablesCSS();
			this.generateAndApplyColorPalettes(theme);
			console.log('Theme applied successfully:', { theme });
			return true;
		} catch (error) {
			console.error('Error applying theme:', error);
			this.removeMaterialVariablesCSS();
			return false;
		}
	}

	/**
	 * Extracts and validates theme colors from configuration
	 * Applies default colors for missing accent/warn values
	 * @param config - Theme configuration object
	 * @returns Validated theme object or null if invalid
	 */
	private extractAndValidateThemeColor(config: ITheme | null): ITheme | null {
		if (!config?.primary || !this.isValidHexColor(config.primary)) {
			return null;
		}

		const theme: ITheme = {
			primary: config.primary,
			accent: config.accent || this.defaultColors.accent,
			warn: config.warn || this.defaultColors.warn,
		};

		return this.isValidHexColor(theme.accent) &&
			this.isValidHexColor(theme.warn)
			? theme
			: null;
	}

	/**
	 * Generates and applies CSS variables for all theme color palettes
	 * @param theme - Validated theme configuration
	 */
	private generateAndApplyColorPalettes(theme: ITheme): void {
		this.applyCSSVariables('primary', theme.primary);
		this.applyCSSVariables('accent', theme.accent);
		this.applyCSSVariables('warn', theme.warn);
	}

	/**
	 * Applies CSS variables for a specific color palette type
	 * Sets color, RGB values, and contrast color variables
	 * @param paletteType - Type of palette (primary, accent, warn)
	 * @param hexColor - Hex color value to apply
	 */
	private applyCSSVariables(paletteType: string, hexColor: string): void {
		const body = document.body;

		// Convert hex to RGB values
		const hexToRgb = (hex: string): string => {
			const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
			if (result) {
				const r = parseInt(result[1], 16);
				const g = parseInt(result[2], 16);
				const b = parseInt(result[3], 16);
				return `${r}, ${g}, ${b}`;
			}
			return '0, 0, 0';
		};

		// Determine contrast color (white or black)
		const getContrastColor = (hex: string): string => {
			const rgb = hexToRgb(hex).split(', ').map(Number);
			const luminance =
				(0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
			return luminance > 0.5 ? '#000000' : '#ffffff';
		};

		// Set Material Design CSS variables
		body.style.setProperty(`--mat-${paletteType}-color`, hexColor);
		body.style.setProperty(
			`--mat-${paletteType}-color-rgb`,
			hexToRgb(hexColor)
		);
		body.style.setProperty(
			`--mat-${paletteType}-contrast-color`,
			getContrastColor(hexColor)
		);
	}

	/**
	 * Loads Material Design CSS variables into the document head
	 * Creates and injects style element if not already present
	 */
	private loadMaterialVariablesCSS(): void {
		// Check if already loaded
		if (this.materialVariablesStyle) {
			return;
		}

		// Create style element with Material Variables CSS
		this.materialVariablesStyle = document.createElement('style');
		this.materialVariablesStyle.id = CUSTOM_THEME_MATERIAL_VARIABLES_ID;
		this.materialVariablesStyle.textContent = this.getMaterialVariablesCSS();

		// Append to head
		document.head.appendChild(this.materialVariablesStyle);
		console.log('Material variables CSS loaded for custom theme');
	}

	/**
	 * Removes Material Design CSS variables from document head
	 * Cleans up injected style element and resets reference
	 */
	private removeMaterialVariablesCSS(): void {
		if (this.materialVariablesStyle) {
			document.head.removeChild(this.materialVariablesStyle);
			this.materialVariablesStyle = null;
			console.log('Material variables CSS removed - using default theme');
		}
	}

	/**
	 * Gets the Material Design CSS variables template
	 * @returns CSS template string with Material Design variables
	 */
	private getMaterialVariablesCSS(): string {
		return MATERIAL_VARIABLES_CSS_TEMPLATE;
	}

	/**
	 * Validates if a string is a valid hex color format
	 * @param color - Color string to validate
	 * @returns True if valid hex color, false otherwise
	 */
	public isValidHexColor(color: string): boolean {
		return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
	}

	/**
	 * Retrieves saved theme configuration from localStorage
	 * @returns Saved theme object or null if not found
	 */
	public getTheme(): ITheme | null {
		return JSON.parse(localStorage.getItem('currentTheme') || 'null') as ITheme | null;
	}

	/**
	 * Saves theme configuration to localStorage
	 * @param theme - Theme configuration to save
	 */
	public setTheme(theme: ITheme): void {
		localStorage.setItem('currentTheme', JSON.stringify(theme));
	}

	/**
	 * Clears current theme and resets to default colors
	 * Removes custom CSS variables and localStorage data
	 */
	public clearTheme(): void {
		// Remove from localStorage
		localStorage.removeItem('currentTheme');
		
		// Remove custom CSS variables
		this.removeMaterialVariablesCSS();
		
		// Reset CSS custom properties to default values
		const body = document.body;
		body.style.removeProperty('--mat-primary-color');
		body.style.removeProperty('--mat-accent-color');
		body.style.removeProperty('--mat-warn-color');
		body.style.removeProperty('--mat-primary-color-rgb');
		body.style.removeProperty('--mat-accent-color-rgb');
		body.style.removeProperty('--mat-warn-color-rgb');
		body.style.removeProperty('--mat-primary-contrast-color');
		body.style.removeProperty('--mat-accent-contrast-color');
		body.style.removeProperty('--mat-warn-contrast-color');
		
		console.log('Theme cleared - reset to default');
	}

	/**
	 * Applies default theme colors based on the theme scheme
	 * @private
	 * @param {ThemeScheme} themeScheme - The theme scheme to apply
	 */
	private applyDefaultThemeColors(themeScheme: ThemeScheme): void {
		// Define default colors for each theme scheme
		const defaultThemeColors = {
			[ThemeScheme.Light]: {
				primary: '#1976d2', // Material Blue 700
				accent: '#388e3c',   // Material Green 600
				warn: '#d32f2f'      // Material Red 700
			},
			[ThemeScheme.Dark]: {
				primary: '#90caf9', // Material Blue 200
				accent: '#a5d6a7',   // Material Green 200
				warn: '#ef5350'      // Material Red 400
			},
			[ThemeScheme.ColorScheme]: {
				primary: '#1976d2', // Material Blue 700 (same as light)
				accent: '#388e3c',   // Material Green 600
				warn: '#d32f2f'      // Material Red 700
			}
		};

		const colors = defaultThemeColors[themeScheme];
		if (colors) {
			// Apply the default colors for the theme scheme
			this.applyCSSVariables('primary', colors.primary);
			this.applyCSSVariables('accent', colors.accent);
			this.applyCSSVariables('warn', colors.warn);
		}
	}
}
