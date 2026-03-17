import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RestaurantTable } from '../../../core/models/table.model';
import { Section } from '../../../core/models/section.model';
import { TableService } from '../../../core/services/table.service';

export interface TableDialogData {
  mode: 'create' | 'edit';
  table?: RestaurantTable;
  sections: Section[];
}

@Component({
  selector: 'app-table-dialog',
  standalone: false,
  templateUrl: './table-dialog.component.html',
  styleUrls: ['./table-dialog.component.scss']
})
export class TableDialogComponent implements OnInit {
  form!: FormGroup;
  saving = false;

  get isEdit(): boolean {
    return this.data.mode === 'edit';
  }

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<TableDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: TableDialogData,
    private tableService: TableService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const t = this.data.table;
    this.form = this.fb.group({
      tableNumber: [t?.tableNumber || '', Validators.required],
      sectionId: [t?.sectionId || null, Validators.required],
      capacity: [t?.capacity || null, [Validators.required, Validators.min(1)]],
      isActive: [t?.isActive ?? true]
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const payload = this.form.value;

    const request$ = this.isEdit
      ? this.tableService.update(this.data.table!.id, payload)
      : this.tableService.create(payload);

    request$.subscribe({
      next: (result) => {
        this.snackBar.open(`Table ${this.isEdit ? 'updated' : 'created'}`, 'OK', { duration: 3000 });
        this.dialogRef.close(result);
      },
      error: () => {
        this.snackBar.open(`Failed to ${this.isEdit ? 'update' : 'create'} table`, 'OK', { duration: 3000 });
        this.saving = false;
      }
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
