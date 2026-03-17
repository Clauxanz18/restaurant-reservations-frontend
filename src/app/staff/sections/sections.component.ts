import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Section } from '../../core/models/section.model';
import { SectionService } from '../../core/services/section.service';
import { SectionDialogComponent } from './section-dialog/section-dialog.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-sections',
  standalone: false,
  templateUrl: './sections.component.html',
  styleUrls: ['./sections.component.scss']
})
export class SectionsComponent implements OnInit {
  displayedColumns = ['name', 'description', 'actions'];
  sections: Section[] = [];
  loading = true;

  constructor(
    private sectionService: SectionService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadSections();
  }

  loadSections(): void {
    this.loading = true;
    this.sectionService.getAll().subscribe({
      next: (sections) => {
        this.sections = sections;
        this.loading = false;
      },
      error: () => {
        this.snackBar.open('Failed to load sections', 'OK', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(SectionDialogComponent, {
      width: '450px',
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadSections();
    });
  }

  openEditDialog(section: Section): void {
    const dialogRef = this.dialog.open(SectionDialogComponent, {
      width: '450px',
      data: { mode: 'edit', section }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadSections();
    });
  }

  deleteSection(section: Section): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Section',
        message: `Are you sure you want to delete the section "${section.name}"?`,
        confirmText: 'Delete'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.sectionService.delete(section.id).subscribe({
          next: () => {
            this.snackBar.open('Section deleted', 'OK', { duration: 3000 });
            this.loadSections();
          },
          error: () => {
            this.snackBar.open('Failed to delete section', 'OK', { duration: 3000 });
          }
        });
      }
    });
  }
}
