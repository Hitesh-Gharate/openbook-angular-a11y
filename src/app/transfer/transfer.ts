import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-transfer',
  imports: [ReactiveFormsModule],
  templateUrl: './transfer.html',
})
export class Transfer {
  private fb = inject(FormBuilder);
  toast = signal('');

  form = this.fb.nonNullable.group({
    from: ['chk', Validators.required],
    to: ['', [Validators.required, Validators.minLength(4)]],
    amount: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
  });

  submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    // Demo only: nothing is sent anywhere.
    this.toast.set('Transfer sent');
    setTimeout(() => this.toast.set(''), 4000);
  }
}
