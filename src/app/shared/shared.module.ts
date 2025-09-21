import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule } from '@angular/material/dialog';

import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component';
import { ThemeColorPickerComponent } from './components/theme-color-picker/theme-color-picker.component';
import { ThemeColorPickerDialogComponent } from './components/theme-color-picker/theme-color-picker-dialog.component';

/**
 * Shared module containing reusable components and utilities
 * Provides breadcrumb navigation and theme color picker functionality
 */
@NgModule({
  declarations: [
    BreadcrumbComponent,
    ThemeColorPickerComponent,
    ThemeColorPickerDialogComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatTooltipModule,
    MatDialogModule,
    MatIconModule
  ],
  exports: [
    BreadcrumbComponent,
    ThemeColorPickerComponent
  ]
})
export class SharedModule { }
