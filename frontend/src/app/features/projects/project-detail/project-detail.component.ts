import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectsService } from '../../../core/services/projects.service';
import { Project } from '../../../core/models/project.model';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { TaskBoardComponent } from '../../tasks/task-board/task-board.component';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    NavbarComponent, ButtonComponent, SpinnerComponent,
    TaskBoardComponent,
  ],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent implements OnInit {
  @Input() id!: string; // populated via withComponentInputBinding()

  project: Project | null = null;
  loading = true;
  error = '';

  constructor(private projectsService: ProjectsService) {}

  ngOnInit(): void {
    this.projectsService.get(Number(this.id)).subscribe({
      next: (p) => { this.project = p; this.loading = false; },
      error: () => { this.error = 'Project not found.'; this.loading = false; },
    });
  }
}
