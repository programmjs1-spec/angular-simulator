import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'plural',
  standalone: true
})
export class PluralPipe implements PipeTransform {

  transform(
    value: number | string,
    one: string,
    few: string,
    many: string
  ): string {

    const number = Math.abs(Number(value));

    if (!Number.isFinite(number)) {
      return many;
    }

    const n = Math.floor(number);
    const lastTwo = n % 100;
    const lastOne = n % 10;

    if (lastTwo >= 11 && lastTwo <= 14) {
      return many;
    }

    if (lastOne === 1) {
      return one;
    }

    if (lastOne >= 2 && lastOne <= 4) {
      return few;
    }

    return many;
  }
}