# Master Component Usage Examples

## Basic Usage - Single Selection

```html
<app-master 
  masterFor="Role" 
  (valueChange)="onRoleChange($event)">
</app-master>
```

```typescript
onRoleChange(value: number | null): void {
  console.log('Selected Role ID:', value);
}
```

## Multiple Selection

```html
<app-master 
  masterFor="Department" 
  [multiple]="true"
  (valueChange)="onDepartmentChange($event)">
</app-master>
```

```typescript
onDepartmentChange(value: number[] | null): void {
  console.log('Selected Department IDs:', value);
}
```

## With Custom Placeholder

```html
<app-master 
  masterFor="Category" 
  placeholder="Choose a category"
  (valueChange)="onCategoryChange($event)">
</app-master>
```

## With Pre-selected Value

```html
<app-master 
  masterFor="Role" 
  [selectedValue]="selectedRoleId"
  (valueChange)="onRoleChange($event)">
</app-master>
```

```typescript
selectedRoleId: number = 1; // Pre-select Admin role
```

## Complete Example with Form

```html
<form nz-form [formGroup]="userForm">
  <nz-form-item>
    <nz-form-label nzRequired>Role</nz-form-label>
    <nz-form-control>
      <app-master 
        masterFor="Role" 
        formControlName="roleId"
        (valueChange)="onRoleChange($event)">
      </app-master>
    </nz-form-control>
  </nz-form-item>
</form>
```

## Component Inputs

- `masterFor: string` - The type of master data to load (e.g., 'Role', 'Category', 'Department')
- `multiple: boolean` - Enable multiple selection (default: false)
- `placeholder: string` - Custom placeholder text (default: "Select {masterFor}")
- `selectedValue: number | number[] | null` - Pre-selected value(s)

## Component Outputs

- `valueChange: EventEmitter<number | number[] | null>` - Emits when selection changes

