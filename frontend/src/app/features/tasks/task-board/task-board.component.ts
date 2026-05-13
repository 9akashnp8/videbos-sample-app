import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TasksService } from '../../../core/services/tasks.service';
import { Task, TaskStatus, TASK_STATUSES } from '../../../core/models/task.model';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { TaskCardComponent } from '../task-card/task-card.component';

interface Column {
  status: TaskStatus;
  label: string;
  tasks: Task[];
}

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [CommonModule, SpinnerComponent, EmptyStateComponent, TaskCardComponent],
  templateUrl: './task-board.component.html',
  styleUrl: './task-board.component.scss',
})
export class TaskBoardComponent implements OnInit {
  @Input() projectId!: number;

  columns: Column[] = TASK_STATUSES.map(s => ({ ...s, tasks: [] }));
  loading = true;

  constructor(private tasksService: TasksService) {}

  ngOnInit(): void {
    this.tasksService.list(this.projectId).subscribe({
      next: (tasks) => {
        this.distributeToColumns(tasks);
        this.loading = false;
      },
      error: () => { this.loading = false; },
    });
  }

  private distributeToColumns(tasks: Task[]): void {
    this.columns.forEach(col => col.tasks = []);
    tasks.forEach(task => {
      const col = this.columns.find(c => c.status === task.status);
      if (col) col.tasks.push(task);
    });
  }

  trackByTask(_: number, task: Task): number {
    return task.id;
  }

  trackByCol(_: number, col: Column): string {
    return col.status;
  }
}
