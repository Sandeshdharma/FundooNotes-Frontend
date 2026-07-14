import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'highlight',
  standalone: true
})
export class HighlightPipe implements PipeTransform {
  transform(value: string | undefined, keyword: string): string {
    if (!value) return '';
    if (!keyword) return value;

    // Escape regex special characters in the keyword
    const escapedKeyword = keyword.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    
    // Create a regular expression for case-insensitive matching
    const regex = new RegExp(`(${escapedKeyword})`, 'gi');

    // Replace the matched keyword with a span wrapping the matched text
    return value.replace(regex, `<span class="search-highlight">$1</span>`);
  }
}
