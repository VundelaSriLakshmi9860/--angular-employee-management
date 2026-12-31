import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm implements OnInit {

  private fb = inject(FormBuilder);
  private employeeService = inject(EmployeeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  isEditMode = false;
  employeeId = 0;
  errorMessage = '';
  saving = false;
  loading = false;
  loadFailed = false;

  employeeForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    department: ['', Validators.required],
    designation: ['', [Validators.required, Validators.pattern(/\S/)]],
    status: ['Active', Validators.required]
  });

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.employeeId = Number(id);
      this.loadEmployee();
    }
  }

  loadEmployee(): void {

    this.loading = true;

    this.employeeService.getEmployee(this.employeeId)
      .subscribe({
        next: (employee) => {
          this.employeeForm.patchValue(employee);
          this.loading = false;
        },
        error: () => {
          this.errorMessage = 'Unable to load employee details.';
          this.loading = false;
          this.loadFailed = true;
        }
      });
  }

  onSubmit(): void {

    if (this.saving || this.loading || this.loadFailed) return;

    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    const employee = this.employeeForm.getRawValue();

    const request = this.isEditMode
      ? this.employeeService.updateEmployee(this.employeeId, employee)
      : this.employeeService.addEmployee(employee);

    request.subscribe({
      next: () => {
        this.saving = false;
        // this.router.navigate(['/employees']);
        this.router.navigate(['/employees'], {
  state: {
    message: this.isEditMode
      ? 'Employee updated successfully!'
      : 'Employee added successfully!'
  }
});
      },


      error: () => {
        this.errorMessage = 'Unable to save employee. Please try again.';
        this.saving = false;
      }
    });
  }
}