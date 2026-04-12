/**
 * Course categories for admission dropdowns and filters (enum + arrays demo).
 */
export enum CourseCategory {
  BCA = 'BCA',
  MCA = 'MCA',
  iMCA = 'iMCA',
  BCA_Hons = 'BCA (Hons)',
}

/** Array backing *ngFor dropdowns / filters */
export const COURSE_CATEGORY_LIST: CourseCategory[] = [
  CourseCategory.BCA,
  CourseCategory.MCA,
  CourseCategory.iMCA,
  CourseCategory.BCA_Hons,
];
