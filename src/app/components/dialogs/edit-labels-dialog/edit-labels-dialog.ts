import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { LabelService } from '../../../services/label.service';

@Component({
  selector: 'app-edit-labels-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatIconModule, MatButtonModule],
  templateUrl: './edit-labels-dialog.html',
  styleUrls: ['./edit-labels-dialog.scss']
})
export class EditLabelsDialog implements OnInit {
  labels: any[] = [];
  newLabelName: string = '';

  constructor(
    public dialogRef: MatDialogRef<EditLabelsDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private labelService: LabelService
  ) { }

  ngOnInit(): void {
    this.getAllLabels();
  }

  getAllLabels() {
    this.labelService.getAllLabels().subscribe({
      next: (res: any) => {
        if (res.success) {
          this.labels = res.data.map((l: any) => ({ ...l, isEditing: false }));
        }
      },
      error: (err) => console.error(err)
    });
  }

  createLabel() {
    if (this.newLabelName.trim()) {
      this.labelService.createLabel(this.newLabelName).subscribe({
        next: (res: any) => {
          if (res.success) {
            this.newLabelName = '';
            this.getAllLabels();
          }
        },
        error: (err) => console.error(err)
      });
    }
  }

  deleteLabel(labelId: number) {
    this.labelService.deleteLabel(labelId).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.getAllLabels();
        }
      },
      error: (err) => console.error(err)
    });
  }

  updateLabel(label: any) {
    if (label.labelName.trim()) {
      this.labelService.updateLabel(label.labelId, label.labelName).subscribe({
        next: (res: any) => {
          if (res.success) {
            label.isEditing = false;
          }
        },
        error: (err) => console.error(err)
      });
    }
  }

  toggleEdit(label: any) {
    label.isEditing = true;
  }

  closeDialog() {
    this.dialogRef.close(true);
  }
}
