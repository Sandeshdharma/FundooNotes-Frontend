import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SidenavService {

  collapsed = signal(false);

  gridView = signal(true);

  toggle(): void {

    this.collapsed.update(value => !value);

  }

  toggleView(): void {

    this.gridView.update(value => !value);

  }

}
