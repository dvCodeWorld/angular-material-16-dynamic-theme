import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MATERIAL_COMPONENTS_DATA, MaterialComponent } from '../../shared/material-components.data';

@Component({
  selector: 'material-overview',
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.scss']
})
export class OverviewComponent {
  components: MaterialComponent[] = MATERIAL_COMPONENTS_DATA;
  active: string = '';

  constructor(private router: Router) {}

  navigateToComponent(component: MaterialComponent): void {
    this.router.navigate(['/material', component.route]);
  }
}
