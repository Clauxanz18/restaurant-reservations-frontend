import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RestaurantTable } from '../../core/models/table.model';
import { Section } from '../../core/models/section.model';
import { TableService } from '../../core/services/table.service';
import { SectionService } from '../../core/services/section.service';
import { TableDialogComponent } from './table-dialog/table-dialog.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-tables',
  standalone: false,
  templateUrl: './tables.component.html',
  styleUrls: ['./tables.component.scss']
})
export class TablesComponent implements OnInit {
  displayedColumns = ['tableNumber', 'sectionName', 'capacity', 'isActive', 'actions'];
  tables: RestaurantTable[] = [];
  filteredTables: RestaurantTable[] = [];
  sections: Section[] = [];
  sectionMap = new Map<number, string>();
  filterSectionId: number | null = null;
  loading = true;

  constructor(
    private tableService: TableService,
    private sectionService: SectionService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadSections();
    this.loadTables();
  }

  loadSections(): void {
    this.sectionService.getAll().subscribe({
      next: (page) => {
        this.sections = page.content;
        this.sectionMap.clear();
        this.sections.forEach(s => this.sectionMap.set(s.id, s.name));
      }
    });
  }

  loadTables(): void {
    this.loading = true;
    this.tableService.getAll().subscribe({
      next: (page) => {
        this.tables = page.content;
        this.applyFilter();
        this.loading = false;
      },
      error: () => {
        this.snackBar.open('Failed to load tables', 'OK', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  getSectionName(sectionId: number): string {
    return this.sectionMap.get(sectionId) || '-';
  }

  onFilterChange(): void {
    this.applyFilter();
  }

  private applyFilter(): void {
    if (this.filterSectionId) {
      this.filteredTables = this.tables.filter(t => t.sectionId === this.filterSectionId);
    } else {
      this.filteredTables = [...this.tables];
    }
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(TableDialogComponent, {
      width: '450px',
      data: { mode: 'create', sections: this.sections }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadTables();
    });
  }

  openEditDialog(table: RestaurantTable): void {
    const dialogRef = this.dialog.open(TableDialogComponent, {
      width: '450px',
      data: { mode: 'edit', table, sections: this.sections }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadTables();
    });
  }

  deleteTable(table: RestaurantTable): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Table',
        message: `Are you sure you want to delete table "${table.tableNumber}"?`,
        confirmText: 'Delete'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.tableService.delete(table.id).subscribe({
          next: () => {
            this.snackBar.open('Table deleted', 'OK', { duration: 3000 });
            this.loadTables();
          },
          error: () => {
            this.snackBar.open('Failed to delete table', 'OK', { duration: 3000 });
          }
        });
      }
    });
  }
}
