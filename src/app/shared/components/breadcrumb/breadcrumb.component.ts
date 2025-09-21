import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subject } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';
import { MATERIAL_COMPONENTS_DATA, MaterialComponent } from '../../../material/shared/material-components.data';

/** Interface for breadcrumb navigation items */
export interface BreadcrumbItem {
  /** Display label for the breadcrumb */
  label: string;
  /** Navigation URL for the breadcrumb */
  url: string;
  /** Whether this is the current active page */
  active: boolean;
}

/**
 * Breadcrumb navigation component that automatically generates navigation trail
 * Based on current route and Material component data
 */
@Component({
  selector: 'breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']
})
export class BreadcrumbComponent implements OnInit, OnDestroy {
  /** Array of breadcrumb items for the current route */
  breadcrumbs: BreadcrumbItem[] = [];
  
  /** Subject for managing component destruction */
  private destroy$ = new Subject<void>();

  constructor(
    private router: Router
  ) {}

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.breadcrumbs = this.createBreadcrumbs();
      });

    // Initial breadcrumbs
    this.breadcrumbs = this.createBreadcrumbs();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Creates breadcrumb items based on current URL segments
   * Generates navigation trail from root to current page
   * @returns Array of breadcrumb items
   */
  private createBreadcrumbs(): BreadcrumbItem[] {
    const url = this.router.url;
    const urlSegments = url.split('/').filter(segment => segment);
    const breadcrumbs: BreadcrumbItem[] = [];

    // Add home breadcrumb
    breadcrumbs.push({
      label: 'Home',
      url: '/',
      active: false
    });

    let currentUrl = '';
    
    urlSegments.forEach((segment, index) => {
      currentUrl += `/${segment}`;
      const isLast = index === urlSegments.length - 1;
      
      let label = this.getSegmentLabel(segment);
      
      breadcrumbs.push({
        label: label,
        url: currentUrl,
        active: isLast
      });
    });

    return breadcrumbs;
  }

  /**
   * Gets display label for a URL segment
   * Maps route segments to user-friendly labels
   * @param segment - URL segment to get label for
   * @returns Human-readable label for the segment
   */
  private getSegmentLabel(segment: string): string {
    // Check if it's a material component
    const materialComponent = MATERIAL_COMPONENTS_DATA.find((comp: MaterialComponent) => comp.route === segment);
    if (materialComponent) {
      return materialComponent.name;
    }

    // Handle special cases
    switch (segment) {
      case 'material':
        return 'Material Components';
      case 'theme-generator':
        return 'Theme Generator';
      default:
        // Convert kebab-case to Title Case
        return segment
          .split('-')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
    }
  }

  /**
   * Navigates to the specified URL
   * @param url - Target URL for navigation
   */
  navigateTo(url: string): void {
    this.router.navigate([url]);
  }
}
