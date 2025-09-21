import { OverviewComponent } from '../components/overview/overview.component';
import { AutocompleteComponent } from '../components/autocomplete/autocomplete.component';
import { BadgeComponent } from '../components/badge/badge.component';
import { BottomSheetComponent } from '../components/bottom-sheet/bottom-sheet.component';
import { ButtonComponent } from '../components/button/button.component';
import { ButtonToggleComponent } from '../components/button-toggle/button-toggle.component';
import { CardComponent } from '../components/card/card.component';
import { CheckboxComponent } from '../components/checkbox/checkbox.component';
import { ChipsComponent } from '../components/chips/chips.component';
import { CoreComponent } from '../components/core/core.component';
import { DatepickerComponent } from '../components/datepicker/datepicker.component';
import { DialogComponent } from '../components/dialog/dialog.component';
import { DividerComponent } from '../components/divider/divider.component';
import { ExpansionPanelComponent } from '../components/expansion-panel/expansion-panel.component';
import { FormFieldComponent } from '../components/form-field/form-field.component';
import { GridListComponent } from '../components/grid-list/grid-list.component';
import { IconComponent } from '../components/icon/icon.component';
import { InputComponent } from '../components/input/input.component';
import { ListComponent } from '../components/list/list.component';
import { MenuComponent } from '../components/menu/menu.component';
import { PaginatorComponent } from '../components/paginator/paginator.component';
import { ProgressBarComponent } from '../components/progress-bar/progress-bar.component';
import { ProgressSpinnerComponent } from '../components/progress-spinner/progress-spinner.component';
import { RadioButtonComponent } from '../components/radio-button/radio-button.component';
import { RipplesComponent } from '../components/ripples/ripples.component';
import { SelectComponent } from '../components/select/select.component';
import { SidenavComponent } from '../components/sidenav/sidenav.component';
import { SlideToggleComponent } from '../components/slide-toggle/slide-toggle.component';
import { SliderComponent } from '../components/slider/slider.component';
import { SnackbarComponent } from '../components/snackbar/snackbar.component';
import { SortHeaderComponent } from '../components/sort-header/sort-header.component';
import { StepperComponent } from '../components/stepper/stepper.component';
import { TableComponent } from '../components/table/table.component';
import { TabsComponent } from '../components/tabs/tabs.component';
import { ToolbarComponent } from '../components/toolbar/toolbar.component';
import { TooltipComponent } from '../components/tooltip/tooltip.component';
import { TreeComponent } from '../components/tree/tree.component';

/** Interface for Material Design component metadata */
export interface MaterialComponent {
  /** Display name of the component */
  name: string;
  /** Brief description of component functionality */
  description: string;
  /** Material icon name for the component */
  icon: string;
  /** Route path for the component demo */
  route: string;
  /** Angular component class */
  component: any;
}

/** Array of all Material Design components with metadata */
export const MATERIAL_COMPONENTS_DATA: MaterialComponent[] = [
  { name: 'Autocomplete', description: 'Suggests relevant options as the user types.', icon: 'search', route: 'autocomplete', component: AutocompleteComponent },
  { name: 'Badge', description: 'A small value indicator that can be overlaid on another object.', icon: 'notifications', route: 'badge', component: BadgeComponent },
  { name: 'Bottom Sheet', description: 'A large interactive panel primarily for mobile devices.', icon: 'call_to_action', route: 'bottom-sheet', component: BottomSheetComponent },
  { name: 'Button', description: 'An interactive button with a range of presentation options.', icon: 'smart_button', route: 'button', component: ButtonComponent },
  { name: 'Button toggle', description: 'A groupable on/off toggle for enabling and disabling options.', icon: 'toggle_on', route: 'button-toggle', component: ButtonToggleComponent },
  { name: 'Card', description: 'A styled container for pieces of itemized content.', icon: 'credit_card', route: 'card', component: CardComponent },
  { name: 'Checkbox', description: 'Captures boolean input with an optional indeterminate mode.', icon: 'check_box', route: 'checkbox', component: CheckboxComponent },
  { name: 'Chips', description: 'Presents a list of items as a set of small, tactile entities.', icon: 'label', route: 'chips', component: ChipsComponent },
  { name: 'Core', description: 'Reusable parts used by other components in the library.', icon: 'build', route: 'core', component: CoreComponent },
  { name: 'Datepicker', description: 'Captures dates, agnostic about their internal representation.', icon: 'date_range', route: 'datepicker', component: DatepickerComponent },
  { name: 'Dialog', description: 'A configurable modal that displays dynamic content.', icon: 'open_in_new', route: 'dialog', component: DialogComponent },
  { name: 'Divider', description: 'A vertical or horizontal visual divider.', icon: 'horizontal_rule', route: 'divider', component: DividerComponent },
  { name: 'Expansion Panel', description: 'A container which can be expanded to reveal more content.', icon: 'expand_more', route: 'expansion-panel', component: ExpansionPanelComponent },
  { name: 'Form field', description: 'Wraps input fields so they are displayed consistently.', icon: 'input', route: 'form-field', component: FormFieldComponent },
  { name: 'Grid list', description: 'A flexible structure for presenting content items in a grid.', icon: 'grid_on', route: 'grid-list', component: GridListComponent },
  { name: 'Icon', description: 'Renders a specified icon.', icon: 'insert_emoticon', route: 'icon', component: IconComponent },
  { name: 'Input', description: 'Enables native inputs to be used within a Form field.', icon: 'text_fields', route: 'input', component: InputComponent },
  { name: 'List', description: 'Presents conventional lists of items.', icon: 'list', route: 'list', component: ListComponent },
  { name: 'Menu', description: 'A floating panel of nestable options.', icon: 'menu', route: 'menu', component: MenuComponent },
  { name: 'Paginator', description: 'Controls for displaying paged data.', icon: 'pages', route: 'paginator', component: PaginatorComponent },
  { name: 'Progress bar', description: 'A linear progress indicator.', icon: 'linear_scale', route: 'progress-bar', component: ProgressBarComponent },
  { name: 'Progress spinner', description: 'A circular progress indicator.', icon: 'donut_large', route: 'progress-spinner', component: ProgressSpinnerComponent },
  { name: 'Radio button', description: 'Allows the user to select one option from a group.', icon: 'radio_button_checked', route: 'radio-button', component: RadioButtonComponent },
  { name: 'Ripples', description: 'Directive for adding Material Design ripple effects', icon: 'touch_app', route: 'ripples', component: RipplesComponent },
  { name: 'Select', description: 'Allows the user to select one or more options using a dropdown.', icon: 'arrow_drop_down', route: 'select', component: SelectComponent },
  { name: 'Sidenav', description: 'A container for content that is fixed to one side of the screen.', icon: 'menu_open', route: 'sidenav', component: SidenavComponent },
  { name: 'Slide toggle', description: 'Captures boolean values as a clickable and draggable switch.', icon: 'toggle_off', route: 'slide-toggle', component: SlideToggleComponent },
  { name: 'Slider', description: 'Allows the user to input a value by dragging along a slider.', icon: 'linear_scale', route: 'slider', component: SliderComponent },
  { name: 'Snackbar', description: 'Displays short actionable messages as an uninvasive alert.', icon: 'announcement', route: 'snackbar', component: SnackbarComponent },
  { name: 'Sort header', description: 'Allows the user to configure how tabular data is sorted.', icon: 'sort', route: 'sort-header', component: SortHeaderComponent },
  { name: 'Stepper', description: 'Presents content as steps through which to progress.', icon: 'format_list_numbered', route: 'stepper', component: StepperComponent },
  { name: 'Table', description: 'A configurable component for displaying tabular data.', icon: 'table_chart', route: 'table', component: TableComponent },
  { name: 'Tabs', description: 'Only presents one view at a time from a provided set of views.', icon: 'tab', route: 'tabs', component: TabsComponent },
  { name: 'Toolbar', description: 'A container for top-level titles and controls.', icon: 'web_asset', route: 'toolbar', component: ToolbarComponent },
  { name: 'Tooltip', description: 'Displays floating content when an object is hovered.', icon: 'info', route: 'tooltip', component: TooltipComponent },
  { name: 'Tree', description: 'Presents hierarchical content as an expandable tree.', icon: 'account_tree', route: 'tree', component: TreeComponent }
];

/** Component map for dynamic routing configuration */
export const COMPONENT_MAP: { [key: string]: any } = {
  'overview': OverviewComponent
};

// Populate the component map from the data
MATERIAL_COMPONENTS_DATA.forEach(item => {
  COMPONENT_MAP[item.route] = item.component;
});
