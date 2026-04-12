import { Pipe, PipeTransform } from '@angular/core';

/** "Sonal K Patel" → "S.K.P." — custom pipe demo for college rubric. */
@Pipe({
  name: 'abbreviateName',
  standalone: true,
})
export class AbbreviateNamePipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value?.trim()) return '';
    const parts = value.trim().split(/\s+/);
    return parts.map((p) => (p[0] ? `${p[0].toUpperCase()}.` : '')).join('');
  }
}
