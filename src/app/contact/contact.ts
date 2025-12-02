import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent {
  form: FormGroup;
  sent = false;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nombre: [''],
      email: [''],
      mensaje: [''],
    });
  }

  submit() {
    this.sent = true;
  }
}
