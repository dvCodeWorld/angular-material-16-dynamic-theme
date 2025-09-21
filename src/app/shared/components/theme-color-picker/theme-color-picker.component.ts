import {
  Component,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ThemeColorPickerDialogComponent } from './theme-color-picker-dialog.component';
import { DragPosition } from '../../models/theme.models';

/**
 * Draggable theme color picker component with floating paint icon
 * Provides access to theme customization dialog
 */
@Component({
  selector: 'theme-color-picker',
  templateUrl: './theme-color-picker.component.html',
  styleUrls: ['./theme-color-picker.component.scss'],
})
export class ThemeColorPickerComponent implements OnInit, OnDestroy {
  /** Reference to the paint icon element for drag functionality */
  @ViewChild('paintIcon', { static: false }) paintIcon!: ElementRef;

  /** Flag indicating if the icon is currently being dragged */
  isDragging = false;
  
  /** Current position of the draggable paint icon */
  dragPosition: DragPosition = {
    x: window.innerWidth - 80,
    y: window.innerHeight - 80
  };

  /** Offset for smooth dragging experience */
  private dragOffset = { x: 0, y: 0 };

  constructor(private dialog: MatDialog) { }

  ngOnInit() {
    this.loadStoredPosition();
    this.setupDragListeners();
  }

  ngOnDestroy() {
    this.removeDragListeners();
  }

  /**
   * Loads the saved position of the paint icon from localStorage
   * Restores previous position or uses default if not found
   */
  private loadStoredPosition() {
    const storedPosition = localStorage.getItem('theme-picker-position');
    if (storedPosition) {
      this.dragPosition = JSON.parse(storedPosition);
    }
  }

  /**
   * Opens the theme color picker dialog
   * Prevents opening if currently dragging the icon
   */
  openColorPicker() {
    if (this.isDragging) return; // Don't open if currently dragging

    const dialogRef = this.dialog.open(ThemeColorPickerDialogComponent, {
      width: 'min(90vw, 600px)',
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Theme applied:', result);
      }
    });
  }

  /**
   * Sets up global mouse event listeners for drag functionality
   */
  private setupDragListeners() {
    document.addEventListener('mousemove', this.onMouseMove.bind(this));
    document.addEventListener('mouseup', this.onMouseUp.bind(this));
  }

  /**
   * Removes global mouse event listeners to prevent memory leaks
   */
  private removeDragListeners() {
    document.removeEventListener('mousemove', this.onMouseMove.bind(this));
    document.removeEventListener('mouseup', this.onMouseUp.bind(this));
  }

  /**
   * Handles mouse down event to start dragging
   * Calculates offset for smooth drag experience
   * @param event - Mouse event from the paint icon
   */
  onMouseDown(event: MouseEvent) {
    this.isDragging = true;
    const rect = this.paintIcon.nativeElement.getBoundingClientRect();
    this.dragOffset.x = event.clientX - rect.left;
    this.dragOffset.y = event.clientY - rect.top;
    event.preventDefault();
  }

  /**
   * Handles mouse move event during dragging
   * Updates position while keeping icon within viewport bounds
   * @param event - Mouse move event
   */
  private onMouseMove(event: MouseEvent) {
    if (!this.isDragging) return;

    const newX = event.clientX - this.dragOffset.x;
    const newY = event.clientY - this.dragOffset.y;

    // Keep within viewport bounds
    const maxX = window.innerWidth - 60;
    const maxY = window.innerHeight - 60;

    this.dragPosition.x = Math.max(0, Math.min(newX, maxX));
    this.dragPosition.y = Math.max(0, Math.min(newY, maxY));
  }

  /**
   * Handles mouse up event to end dragging
   * Saves final position to localStorage
   */
  private onMouseUp() {
    if (this.isDragging) {
      this.isDragging = false;
      // Save position to localStorage
      localStorage.setItem(
        'theme-picker-position',
        JSON.stringify(this.dragPosition)
      );
    }
  }

  /**
   * Gets the CSS style object for positioning the paint icon
   * @returns Style object with position coordinates
   */
  getIconStyle() {
    return {
      position: 'fixed',
      left: this.dragPosition.x + 'px',
      top: this.dragPosition.y + 'px',
      zIndex: '1000'
    };
  }
}
