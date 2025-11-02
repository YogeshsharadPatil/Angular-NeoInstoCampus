import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Master } from '../models/interfaces/master.interface';

@Injectable({
  providedIn: 'root'
})
export class MasterService {
  // Mock master data
  private mockMasters: Master[] = [
    // Role masters
    { masterId: 1, masterFor: 'Role', masterValue: 'Admin' },
    { masterId: 2, masterFor: 'Role', masterValue: 'Manager' },
    { masterId: 3, masterFor: 'Role', masterValue: 'Employee' },
    { masterId: 4, masterFor: 'Role', masterValue: 'Viewer' },
    
    // Category masters
    { masterId: 5, masterFor: 'Category', masterValue: 'Technology' },
    { masterId: 6, masterFor: 'Category', masterValue: 'Finance' },
    { masterId: 7, masterFor: 'Category', masterValue: 'Healthcare' },
    { masterId: 8, masterFor: 'Category', masterValue: 'Education' },
    
    // Department masters
    { masterId: 9, masterFor: 'Department', masterValue: 'IT' },
    { masterId: 10, masterFor: 'Department', masterValue: 'HR' },
    { masterId: 11, masterFor: 'Department', masterValue: 'Finance' },
    { masterId: 12, masterFor: 'Department', masterValue: 'Operations' },
    { masterId: 13, masterFor: 'Department', masterValue: 'Sales' },
    { masterId: 14, masterFor: 'Department', masterValue: 'Marketing' },
  ];

  /**
   * Get masters by masterFor type
   * @param masterFor - The type of master to fetch (e.g., 'Role', 'Category', 'Department')
   * @returns Observable<Master[]> - List of master items
   */
  getMasters(masterFor: string): Observable<Master[]> {
    const filteredMasters = this.mockMasters.filter(
      master => master.masterFor === masterFor
    );
    
    // Simulate API call with delay
    return of(filteredMasters).pipe(
      delay(500) // Simulate network delay
    );
  }
}

