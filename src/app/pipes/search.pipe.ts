import { Pipe, PipeTransform } from '@angular/core';
import { Conference } from '../models/conference';

@Pipe({
  name: 'search',
})
export class SearchPipe implements PipeTransform {
  transform(conferences: Conference[], searchTerm: string): Conference[] {
    if (!searchTerm || searchTerm.trim() === '') {
      return conferences;
    }
    return conferences.filter((c) =>
      c.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
}
