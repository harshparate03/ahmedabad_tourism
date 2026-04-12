import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  email = 'hello@amdavad-tourism.demo';
  phone = '+91 79 0000 0000';
  address = 'Department of Tourism Studies, Ahmedabad, Gujarat, India';
}
