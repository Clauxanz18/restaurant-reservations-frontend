import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Section } from '../../../core/models/section.model';
import { SectionService } from '../../../core/services/section.service';

export interface SectionDialogData {
  mode: 'create' | 'edit';
  section?: Section;
}

@Component({
  selector: 'app-section-dialog',
  standalone: false,
  templateUrl: './section-dialog.component.html',
  styleUrls: ['./section-dialog.component.scss']
})
export class SectionDialogComponent implements OnInit {
  form!: FormGroup;
  saving = false;

  get isEdit(): boolean {
    return this.data.mode === 'edit';
  }

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<SectionDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: SectionDialogData,
    private sectionService: SectionService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const s = this.data.section;
    this.form = this.fb.group({
      name: [s?.name || '', Validators.required],
      description: [s?.description || '']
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
      ? this.sectionService.update(this.data.section!.id, payload)
      : this.sectionService.create(payload);

    request$.subscribe({
      next: (result) => {
        this.snackBar.open(`Section ${this.isEdit ? 'updated' : 'created'}`, 'OK', { duration: 3000 });
        this.dialogRef.close(result);
      },
      error: () => {
        this.snackBar.open(`Failed to ${this.isEdit ? 'update' : 'create'} section`, 'OK', { duration: 3000 });
        this.saving = false;
      }
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
