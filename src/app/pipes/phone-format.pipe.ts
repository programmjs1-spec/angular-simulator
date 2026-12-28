import { Pipe, PipeTransform } from '@angular/core';

export type PhoneFormat =
  | 'compact'
  | 'international'
  | 'national'
  | 'masked';

@Pipe({
  name: 'phoneFormat',
  standalone: true
})
export class PhoneFormatPipe implements PipeTransform {

  transform(
    value: string | null | undefined,
    format: PhoneFormat = 'international'
  ): string {

    if (!value) {
      return '';
    }

    // Удаляем пробелы, скобки, дефисы и точки
    const cleaned = value.replace(/[^\d+]/g, '');

    if (format === 'compact') {
      return cleaned;
    }

    // Оставляем только цифры
    const digits = cleaned.replace(/\D/g, '');

    // Украинский номер с кодом страны
    const national = digits.startsWith('38') && digits.length === 12
      ? digits.slice(2)
      : digits;

    if (national.length !== 10) {
      return cleaned;
    }

    const operator = national.slice(0, 3);
    const first = national.slice(3, 6);
    const second = national.slice(6, 8);
    const last = national.slice(8, 10);

    switch (format) {

      case 'national':
        return `${operator} ${first} ${second} ${last}`;

      case 'masked':
        return `+38 ${operator} *** ** ${last}`;

      case 'international':
      default:
        return `+38 ${operator} ${first} ${second} ${last}`;
    }
  }
}