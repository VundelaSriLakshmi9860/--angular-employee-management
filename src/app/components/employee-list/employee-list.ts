import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee';
import { Employee } from '../../models/employee';
import { SearchBar } from '../search-bar/search-bar';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, RouterLink, SearchBar],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  private employeeService = inject(EmployeeService);

  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];

  errorMessage = '';
  successMessage = '';
  loading = false;

  filters = {
    name: '',
    department: '',
    status: ''
  };
  showSuccess(message: string): void {
  this.successMessage = message;

  setTimeout(() => {
    this.successMessage = '';
  }, 3000);
}

  // ngOnInit(): void {
  //   this.loadEmployees();
  // }
  ngOnInit(): void {
  if (history.state?.message) {
    this.showSuccess(history.state.message);

    const state = { ...history.state };
    delete state.message;
    history.replaceState(state, '');
  }

  this.loadEmployees();
}

  loadEmployees(): void {
    this.loading = true;
    this.errorMessage = '';

    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.applyFilters(this.filters);
        this.loading = false;
      },
      error: () => {
        this.errorMessage =
          'Unable to load employees. Please try again.';
        this.loading = false;
      }
    });
  }

  applyFilters(filters: {
    name: string;
    department: string;
    status: string;
  }): void {

    this.filters = filters;

    this.filteredEmployees = this.employees.filter(employee => {

      const matchesName = employee.name
        .toLowerCase()
        .includes(filters.name.trim().toLowerCase());

      const matchesDepartment =
        !filters.department ||
        employee.department === filters.department;

      const matchesStatus =
        !filters.status ||
        employee.status === filters.status;

      return matchesName && matchesDepartment && matchesStatus;
    });
  }

  deleteEmployee(id: number): void {

    const confirmed = confirm(
      'Are you sure you want to delete this employee?'
    );

    if (!confirmed) return;

    this.employeeService.deleteEmployee(id).subscribe({
      next: () => {
  this.loadEmployees();
  this.showSuccess('Employee deleted successfully!');
},
      error: () => {
        this.errorMessage = 'Unable to delete employee.';
      }
    });
  }
}