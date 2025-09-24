import { Component } from '@angular/core';
import { ThemeService } from './core/services/theme.service';
import { ThemeScheme } from './shared/models/theme.models';

/**
 * Root application component that manages theme switching and initialization
 */
@Component({
  selector: 'root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  /** Current active theme scheme */
  currentThemeScheme: ThemeScheme;
  
  /** Theme enum exposed to template for UI controls */
  ThemeScheme = ThemeScheme;

  constructor(private _themeService: ThemeService) {
    this._themeService.initThemeScheme();
    this.currentThemeScheme = this._themeService.getCurrentTheme();
    this.setThemeFromLocalStorage();
  }

  /**
   * Loads and applies theme configuration from localStorage
   * Applies saved custom colors if available
   */
  setThemeFromLocalStorage() {
    const theme = this._themeService.getTheme();
    if (theme) {
      this._themeService.applyThemeByColors(theme);
    }
  }

  /**
   * Updates the current theme scheme and applies it
   * @param themeScheme - The new theme scheme to apply
   */
  updateThemeScheme(themeScheme: ThemeScheme) {
    this._themeService.updateThemeScheme(themeScheme);
    this.currentThemeScheme = themeScheme;
  }
}
