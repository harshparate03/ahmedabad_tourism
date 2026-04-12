import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CourseCategory } from '../../models/course-category.enum';
import { Product } from '../../models/product.model';
import { Student } from '../../models/student.model';
import { UserService } from '../../services/user.service';
import { AbbreviateNamePipe } from '../../shared/pipes/abbreviate-name.pipe';
import { DashboardComponent } from '../../shared/components/dashboard/dashboard.component';
import { StudentCardComponent } from '../../shared/components/student-card/student-card.component';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, FormsModule, DashboardComponent, StudentCardComponent, AbbreviateNamePipe],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
})
export class AdminComponent implements OnInit {
  /** Two-way bound draft fields (separate object so we can “Save profile”). */
  profileDraft = { name: '', phone: '', address: '' };

  /** Toggle list visibility with *ngIf. */
  showStudents = true;

  /** Demo students rendered with *ngFor + reusable cards. */
  students: Student[] = [
    new Student(1, 'Isha Desai', CourseCategory.BCA, 88),
    new Student(2, 'Kabir Joshi', CourseCategory.MCA, 76),
    new Student(3, 'Neha Parmar', CourseCategory.iMCA, 92),
  ];

  /** Product interface demo grid. */
  products: Product[] = [
    { id: 1, name: 'Heritage walk ticket', price: 250, category: 'Tour' },
    { id: 2, name: 'Museum combo', price: 120, category: 'Culture' },
    { id: 3, name: 'Food trail map', price: 99, category: 'Guide' },
  ];

  saved = false;

  constructor(readonly users: UserService) {}

  ngOnInit(): void {
    const u = this.users.currentUser();
    if (!u) return;
    this.profileDraft = { name: u.name, phone: u.phone, address: u.address };
  }

  saveProfile(): void {
    this.users.updateProfile({
      name: this.profileDraft.name,
      phone: this.profileDraft.phone,
      address: this.profileDraft.address,
    });
    this.saved = true;
    setTimeout(() => (this.saved = false), 2000);
  }
}
