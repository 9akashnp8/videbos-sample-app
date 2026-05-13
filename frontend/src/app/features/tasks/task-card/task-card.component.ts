import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../../core/models/task.model';
import { BadgeComponent } from '../../../shared/components/badge/badge.component';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule, BadgeComponent],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.scss',
})
export class TaskCardComponent {
  @Input() task!: Task;

  get priorityLabel(): string {
    const labels: Record<string, string> = {
      low: 'Low', medium: 'Medium', high: 'High', urgent: 'Urgent',
    };
    return labels[this.task.priority] ?? this.task.priority;
  }

  get isOverdue(): boolean {
    if (!this.task.due_date || this.task.status === 'done') return false;
    return new Date(this.task.due_date) < new Date();
  }

  get formattedDueDate(): string {
    if (!this.task.due_date) return '';
    return new Date(this.task.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
}
