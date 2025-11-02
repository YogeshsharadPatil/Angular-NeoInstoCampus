import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

// NG Zorro Imports
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzIconModule } from 'ng-zorro-antd/icon';

// Service and Model
import { MasterService } from '../../../core/services/master.service';
import { Master } from '../../../core/models/interfaces/master.interface';

@Component({
  selector: 'app-master',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzSelectModule,
    NzFormModule,
    NzSpinModule,
    NzIconModule
  ],
  templateUrl: './master.component.html',
  styleUrl: './master.component.scss'
})
export class MasterComponent implements OnInit, OnChanges {
  @Input() masterFor: string = '';
  @Input() multiple: boolean = false;
  @Input() placeholder: string = '';
  @Input() selectedValue: number | number[] | null = null;
  
  @Output() valueChange = new EventEmitter<number | number[] | null>();

  masters$: Observable<Master[]> = of([]);
  masters: Master[] = [];
  isLoading: boolean = false;
  selectedValues: number | number[] | null = null;

  constructor(private masterService: MasterService) {}

  ngOnInit(): void {
    this.selectedValues = this.selectedValue;
    this.loadMasters();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['masterFor'] && !changes['masterFor'].firstChange) {
      this.loadMasters();
    }
    if (changes['selectedValue']) {
      this.selectedValues = this.selectedValue;
    }
  }

  /**
   * Load masters based on masterFor input
   */
  loadMasters(): void {
    if (!this.masterFor) {
      this.masters$ = of([]);
      this.masters = [];
      return;
    }

    this.isLoading = true;
    this.masters$ = this.masterService.getMasters(this.masterFor).pipe(
      tap((masters) => {
        this.masters = masters;
        this.isLoading = false;
      }),
      catchError((error) => {
        console.error('Error loading masters:', error);
        this.isLoading = false;
        this.masters = [];
        return of([]);
      })
    );
  }

  /**
   * Handle selection change
   */
  onSelectionChange(value: number | number[] | null): void {
    this.selectedValues = value;
    this.valueChange.emit(value);
  }

  /**
   * Get placeholder text
   */
  getPlaceholder(): string {
    if (this.placeholder) {
      return this.placeholder;
    }
    return `Select ${this.masterFor}`;
  }
}

