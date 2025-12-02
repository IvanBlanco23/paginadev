import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingComponent {
  form: FormGroup;
  scheduled = false;

  hours: string[] = [
    '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00'
  ];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nombre: [''],
      email: [''],
      fecha: [''],
      hora: ['']
    });
  }

  book() {
    this.scheduled = true;
  }
}
