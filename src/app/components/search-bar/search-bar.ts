import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar {

  searchName = '';
  department = '';
  status = '';

  @Output() filterChange = new EventEmitter<{
    name: string;
    department: string;
    status: string;
  }>();

  applyFilters(): void {
    this.filterChange.emit({
      name: this.searchName,
      department: this.department,
      status: this.status
    });
  }

  clearFilters(): void {
    this.searchName = '';
    this.department = '';
    this.status = '';

    this.applyFilters();
  }
}