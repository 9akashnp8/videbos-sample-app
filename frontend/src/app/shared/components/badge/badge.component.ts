import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';

// Status and priority values map directly to badge variants via CSS classes —
// the frontend agent can add new status-to-variant mappings here.
@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss',
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'default';
  /** Pass a raw status/priority string and the component maps it to a variant. */
  @Input() set status(val: string) {
    const map: Record<string, BadgeVariant> = {
      backlog: 'default', todo: 'info', in_progress: 'warning', in_review: 'primary', done: 'success',
      low: 'default', medium: 'info', high: 'warning', urgent: 'danger',
    };
    this.variant = map[val] ?? 'default';
  }
}
