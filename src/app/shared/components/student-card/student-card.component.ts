import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Student } from '../../../models/student.model';
import { AbbreviateNamePipe } from '../../pipes/abbreviate-name.pipe';

@Component({
  selector: 'app-student-card',
  imports: [CommonModule, AbbreviateNamePipe],
  templateUrl: './student-card.component.html',
  styleUrl: './student-card.component.css',
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
}
