import { CourseCategory } from './course-category.enum';

/**
 * Student entity used with class instances and student-card component.
 */
export class Student {
  constructor(
    public id: number,
    public name: string,
    public course: CourseCategory,
    public marks: number,
  ) {}

  /** Derived display helper */
  gradeLabel(): string {
    if (this.marks >= 90) return 'A+';
    if (this.marks >= 75) return 'A';
    if (this.marks >= 60) return 'B';
    return 'Needs improvement';
  }
}
