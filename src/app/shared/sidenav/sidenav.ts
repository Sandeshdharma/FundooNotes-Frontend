import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

import { SidenavService } from '../../services/sidenav.service';

import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { EditLabelsDialog } from '../../components/dialogs/edit-labels-dialog/edit-labels-dialog';
import { LabelService } from '../../services/label.service';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.scss'
})
export class Sidenav {

  private sidenavService = inject(SidenavService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private labelService = inject(LabelService);
  private notesService = inject(NotesService);

  labels = this.labelService.labels;

  ngOnInit() {
    this.labelService.loadLabels();
  }

  collapsed = this.sidenavService.collapsed;

  activeItem = 'Notes';

  items = [
    { icon: 'lightbulb', label: 'Notes' },
    { icon: 'notifications', label: 'Reminders' },
    { icon: 'edit', label: 'Edit labels' },
    { icon: 'archive', label: 'Archive' },
    { icon: 'delete', label: 'Bin' }
  ];

  setActive(label: string): void {

  this.activeItem = label;

  switch (label) {

    case 'Notes':
      this.notesService.selectedLabel.set('');
      this.router.navigate(['/dashboard']);
      break;

    case 'Archive':
      this.notesService.selectedLabel.set('');
      this.router.navigate(['/dashboard/archive']);
      break;

    case 'Bin':
      this.notesService.selectedLabel.set('');
      this.router.navigate(['/dashboard/trash']);
      break;

    case 'Edit labels':
      this.openEditLabelsDialog();
      break;
      
    default:
      if (this.labels().some(l => l.labelName === label)) {
        this.notesService.selectedLabel.set(label);
        this.router.navigate(['/dashboard']);
      }
      break;
  }

}

  openEditLabelsDialog() {
    this.dialog.open(EditLabelsDialog, {
      width: '300px',
      autoFocus: false
    });
  }

}
