import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

/** Reactive <code>FormArray</code> demo: dynamic rows for subjects + marks. */
@Component({
  selector: 'app-student-subjects',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-subjects.component.html',
  styleUrl: './student-subjects.component.css',
})
export class StudentSubjectsComponent {
  form: FormGroup;
  submitted = false;
  payload: unknown = null;

  constructor(private readonly fb: FormBuilder) {
    this.form = this.fb.group({
      subjects: this.fb.array([this.createRow(), this.createRow()]),
    });
  }

  get subjects(): FormArray {
    return this.form.get('subjects') as FormArray;
  }

  private createRow(): FormGroup {
    return this.fb.group({
      name: this.fb.nonNullable.control('', { validators: [Validators.required, Validators.minLength(2)] }),
      marks: this.fb.control<number | null>(null, {
        validators: [Validators.required, Validators.min(0), Validators.max(100)],
      }),
    });
  }

  addSubject(): void {
    this.subjects.push(this.createRow());
  }

  removeSubject(index: number): void {
    if (this.subjects.length <= 1) return;
    this.subjects.removeAt(index);
  }

  submit(): void {
    this.submitted = true;
    this.payload = null;
    if (this.form.invalid) return;
    this.payload = this.form.getRawValue();
  }
}
