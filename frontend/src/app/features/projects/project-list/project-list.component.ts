import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProjectsService } from '../../../core/services/projects.service';
import { Project, PROJECT_COLORS } from '../../../core/models/project.model';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { CardComponent } from '../../../shared/components/card/card.component';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    NavbarComponent, ButtonComponent, CardComponent,
    SpinnerComponent, EmptyStateComponent,
  ],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.scss',
})
export class ProjectListComponent implements OnInit {
  projects: Project[] = [];
  loading = true;
  showCreateModal = false;
  creating = false;
  createError = '';

  readonly colors = PROJECT_COLORS;

  form = this.fb.group({
    name:        ['', [Validators.required, Validators.maxLength(100)]],
    identifier:  ['', [Validators.required, Validators.maxLength(6), Validators.pattern(/^[A-Z0-9]+$/)]],
    description: [''],
    color:       ['#6366F1'],
  });

  constructor(
    private projectsService: ProjectsService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.projectsService.list().subscribe({
      next: (projects) => { this.projects = projects; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  openCreate(): void {
    this.form.reset({ color: '#6366F1' });
    this.createError = '';
    this.showCreateModal = true;
  }

  closeCreate(): void {
    this.showCreateModal = false;
  }

  autoIdentifier(): void {
    const name = this.form.value.name ?? '';
    const identifier = name
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 6);
    this.form.patchValue({ identifier });
  }

  submitCreate(): void {
    if (this.form.invalid || this.creating) return;
    this.creating = true;
    this.createError = '';

    this.projectsService.create(this.form.value as any).subscribe({
      next: (project) => {
        this.projects.unshift(project);
        this.creating = false;
        this.closeCreate();
      },
      error: (err) => {
        this.createError = err.error?.name?.[0] ?? err.error?.identifier?.[0] ?? 'Failed to create project.';
        this.creating = false;
      },
    });
  }
}
