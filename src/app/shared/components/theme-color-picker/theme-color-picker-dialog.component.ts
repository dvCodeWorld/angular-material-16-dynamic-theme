import { Component, OnInit } from '@angular/core';
import {
    FormBuilder,
    FormGroup,
    Validators,
    AbstractControl,
} from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ACCENT_COLOR, ColorHistory, PRIMARY_COLOR, WARN_COLOR } from '../../models/theme.models';
import { ThemeService } from '../../../core/services/theme.service';

/**
 * Dialog component for theme color customization
 * Provides color picker interface with history and validation
 */
@Component({
    selector: 'theme-color-picker-dialog',
    templateUrl: './theme-color-picker-dialog.component.html',
    styleUrls: ['./theme-color-picker-dialog.component.scss'],
})

export class ThemeColorPickerDialogComponent implements OnInit {
    /** Reactive form for color input and validation */
    colorForm: FormGroup;

    /** Array of previously applied color schemes */
    colorHistory: ColorHistory[] = [];

    /** Currently selected theme name for highlighting */
    selectedTheme: string | null = null;

    constructor(
        private _formBuilder: FormBuilder,
        private _themeService: ThemeService,
        public dialogRef: MatDialogRef<ThemeColorPickerDialogComponent>
    ) {
        this.colorForm = this._formBuilder.group({
            primary: ['', [Validators.required, this.hexColorValidator]],
            accent: ['', [this.hexColorValidator]],
            warn: ['', [this.hexColorValidator]],
            themeName: ['', [Validators.required, Validators.minLength(1)]],
        });
    }

    ngOnInit() {
        this.loadColorHistory();
        this.loadCurrentThemeColors();
    }

    /**
     * Loads color history from localStorage
     * Populates the history array for user selection
     */
    private loadColorHistory() {
        const storedHistory = localStorage.getItem('theme-color-history');
        if (storedHistory) {
            this.colorHistory = JSON.parse(storedHistory);
        }
    }

    /**
     * Loads current theme colors into the form
     * Uses saved theme or extracts from CSS variables
     */
    private loadCurrentThemeColors() {
        const theme = this._themeService.getTheme();
        if (theme) {
            this.colorForm.patchValue({
                primary: theme.primary,
                accent: theme.accent,
                warn: theme.warn,
            });
        } else {
            this.colorForm.patchValue({
                primary:
                    this.getPrimaryColor(getComputedStyle(document.body).getPropertyValue('--mat-primary-color')?.trim()),
                accent:
                    this.getAccentColor(getComputedStyle(document.body).getPropertyValue('--mat-accent-color')?.trim()),
                warn:
                    this.getWarnColor(getComputedStyle(document.body).getPropertyValue('--mat-warn-color')?.trim()),
            });
        }
    }

    /**
     * Custom validator for hex color format
     * @param control - Form control to validate
     * @returns Validation error object or null if valid
     */
    private hexColorValidator = (
        control: AbstractControl
    ): { [key: string]: any } | null => {
        if (!control.value) return null;

        if (!this._themeService.isValidHexColor(control.value)) {
            return { invalidHex: true };
        }
        return null;
    };

    /**
     * Handles color picker input changes
     * Updates form and preview in real-time
     * @param colorType - Type of color being changed (primary, accent, warn)
     * @param event - Input change event
     */
    onColorChange(colorType: string, event: any) {
        const color = event.target.value;
        this.colorForm.patchValue({ [colorType]: color });
    }

    /**
     * Applies the selected theme colors and closes the dialog
     * Generates theme variables and saves to history
     */
    applyTheme() {
        if (this.colorForm.valid) {
            const colors = this.colorForm.value;

            document.body.style.setProperty('--mat-primary-color', this.getPrimaryColor(colors.primary));
            document.body.style.setProperty('--mat-accent-color', this.getAccentColor(colors.accent));
            document.body.style.setProperty('--mat-warn-color', this.getWarnColor(colors.warn));

            this.generateNewThemeVariables();
            this.saveToHistory(colors);
            this.dialogRef.close(colors);
        }
    }
    /**
     * Generates new theme variables using the theme service
     */
    private generateNewThemeVariables() {
        this._themeService.applyThemeByColors(this.colorForm.value);
    }

    /**
     * Saves the applied theme to history and localStorage
     * Maintains a maximum of 5 history items
     * @param colors - Color configuration to save
     */
    private saveToHistory(colors: any) {
        const historyItem: ColorHistory = {
            primary: colors.primary,
            accent: colors.accent || ACCENT_COLOR,
            warn: colors.warn || WARN_COLOR,
            themeName: colors.themeName,
        };

        this._themeService.setTheme(historyItem);

        this.colorHistory = this.colorHistory.filter(
            (item) => item.themeName !== historyItem.themeName
        );

        this.colorHistory.unshift(historyItem);

        if (this.colorHistory.length > 5) {
            this.colorHistory = this.colorHistory.slice(0, 5);
        }

        localStorage.setItem(
            'theme-color-history',
            JSON.stringify(this.colorHistory)
        );
    }

    /**
     * Applies a color scheme from history to the form
     * Updates form values and preview
     * @param historyItem - Historical color scheme to apply
     */
    applyHistoryColor(historyItem: ColorHistory) {
        this.colorForm.patchValue({
            primary: historyItem.primary,
            accent: historyItem.accent,
            warn: historyItem.warn,
            themeName: historyItem.themeName,
        });
        this.selectedTheme = historyItem.themeName;
    }

    /**
     * Deletes a theme from history
     * @param themeName - Name of theme to delete
     * @param event - Click event to prevent propagation
     */
    deleteTheme(themeName: string, event: Event) {
        event.stopPropagation(); // Prevent triggering applyHistoryColor
        
        // Remove theme from history
        this.colorHistory = this.colorHistory.filter(
            item => item.themeName !== themeName
        );
        
        // Update localStorage
        localStorage.setItem('theme-color-history', JSON.stringify(this.colorHistory));
        
        // If deleted theme was selected, clear selection
        if (this.selectedTheme === themeName) {
            this.selectedTheme = null;
        }
        
        // If no themes left, reset to default
        if (this.colorHistory.length === 0) {
            this.resetToDefault();
        }
    }

    /**
     * Resets form and theme to default values
     * Clears localStorage and removes custom CSS variables
     */
    private resetToDefault() {
        // Clear theme history from localStorage
        localStorage.removeItem('theme-color-history');
        
        // Clear current theme
        this._themeService.clearTheme();
        
        // Reset form to default values
        this.colorForm.patchValue({
            primary: PRIMARY_COLOR,
            accent: ACCENT_COLOR,
            warn: WARN_COLOR,
            themeName: ''
        });
        
        // Clear selection
        this.selectedTheme = null;
    }

    /**
     * Checks if a theme is currently selected
     * @param themeName - Name of theme to check
     * @returns True if theme is selected
     */
    isThemeSelected(themeName: string): boolean {
        return this.selectedTheme === themeName;
    }

    /**
     * TrackBy function for ngFor optimization in history list
     * @param index - Array index
     * @param item - ColorHistory item
     * @returns Unique identifier for tracking
     */
    trackByThemeName(index: number, item: ColorHistory): string {
        return item.themeName;
    }

    /**
     * Gets primary color with fallback to default
     * @param color - Color value to validate
     * @returns Valid primary color or default
     */
    getPrimaryColor(color: string): string {
        return color || PRIMARY_COLOR;
    }

    /**
     * Gets accent color with fallback to default
     * @param color - Color value to validate
     * @returns Valid accent color or default
     */
    getAccentColor(color: string): string {
        return color || ACCENT_COLOR;
    }

    /**
     * Gets warn color with fallback to default
     * @param color - Color value to validate
     * @returns Valid warn color or default
     */
    getWarnColor(color: string): string {
        return color || WARN_COLOR;
    }
}
