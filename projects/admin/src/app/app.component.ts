import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Task {
  id: number;
  title: string;
  done: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main class="wrap">
      <header>
        <h1>Tasks</h1>
        <p class="sub">Angular CRUD demo. The store is in memory: a reload starts the list over.</p>
      </header>

      <form class="add" (ngSubmit)="add()">
        <input id="new-task" name="newTask" [(ngModel)]="draft" placeholder="What needs doing?" autocomplete="off" aria-label="New task">
        <button id="add" type="submit" [disabled]="!draft.trim()">Add task</button>
      </form>

      <p class="count" id="count">{{ open }} open of {{ tasks.length }}</p>

      <ul class="list" id="list">
        <li *ngFor="let t of tasks" [class.done]="t.done" [attr.data-id]="t.id">
          <input type="checkbox" [checked]="t.done" (change)="toggle(t)" [attr.aria-label]="'Done: ' + t.title">
          <ng-container *ngIf="editingId !== t.id; else editing">
            <span class="title">{{ t.title }}</span>
            <button type="button" class="link" (click)="startEdit(t)">Edit</button>
            <button type="button" class="link danger" (click)="remove(t)">Delete</button>
          </ng-container>
          <ng-template #editing>
            <input class="edit" [(ngModel)]="editingTitle" [ngModelOptions]="{standalone: true}" (keyup.enter)="saveEdit()" aria-label="Edit task">
            <button type="button" class="link" (click)="saveEdit()">Save</button>
            <button type="button" class="link" (click)="cancelEdit()">Cancel</button>
          </ng-template>
        </li>
      </ul>
      <p class="empty" *ngIf="!tasks.length">No tasks left. Add one above.</p>
    </main>
  `,
  styles: [`
    :host { display: block; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: #1f2328; background: #f6f7f9; min-height: 100vh; }
    .wrap { max-width: 34rem; margin: 0 auto; padding: 3rem 1.25rem 4rem; }
    header h1 { margin: 0 0 .25rem; font-size: 1.75rem; letter-spacing: -.02em; }
    .sub { margin: 0 0 1.5rem; color: #5a6472; font-size: .9rem; }
    .add { display: flex; gap: .5rem; margin-bottom: 1rem; }
    .add input { flex: 1; padding: .6rem .75rem; border: 1px solid #ccd2da; border-radius: .5rem; font-size: 1rem; background: #fff; }
    .add button { padding: .6rem 1rem; border: 0; border-radius: .5rem; background: #1f6feb; color: #fff; font-size: .95rem; font-weight: 600; cursor: pointer; }
    .add button:disabled { background: #9db8dd; cursor: default; }
    .count { margin: 0 0 .75rem; font-size: .85rem; color: #5a6472; }
    .list { list-style: none; margin: 0; padding: 0; display: grid; gap: .5rem; }
    .list li { display: flex; align-items: center; gap: .6rem; padding: .7rem .85rem; background: #fff; border: 1px solid #e3e7ec; border-radius: .6rem; }
    .list li.done .title { color: #8b95a1; text-decoration: line-through; }
    .title { flex: 1; word-break: break-word; }
    .edit { flex: 1; padding: .35rem .5rem; border: 1px solid #ccd2da; border-radius: .4rem; font-size: .95rem; }
    .link { border: 0; background: none; color: #1f6feb; font-size: .85rem; cursor: pointer; padding: .2rem .3rem; }
    .link.danger { color: #cf222e; }
    .empty { color: #5a6472; font-size: .9rem; }
    input[type=checkbox] { width: 1.05rem; height: 1.05rem; }
  `]
})
export class AppComponent {
  tasks: Task[] = [
    { id: 1, title: 'Read this list', done: true },
    { id: 2, title: 'Add a task of your own', done: false },
    { id: 3, title: 'Edit one, then delete one', done: false }
  ];
  draft = '';
  editingId: number | null = null;
  editingTitle = '';
  private nextId = 4;

  get open(): number {
    return this.tasks.filter(t => !t.done).length;
  }

  add(): void {
    const title = this.draft.trim();
    if (!title) { return; }
    this.tasks = [...this.tasks, { id: this.nextId++, title, done: false }];
    this.draft = '';
  }

  toggle(t: Task): void {
    t.done = !t.done;
  }

  startEdit(t: Task): void {
    this.editingId = t.id;
    this.editingTitle = t.title;
  }

  saveEdit(): void {
    const title = this.editingTitle.trim();
    if (title && this.editingId !== null) {
      const t = this.tasks.find(x => x.id === this.editingId);
      if (t) { t.title = title; }
    }
    this.cancelEdit();
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editingTitle = '';
  }

  remove(t: Task): void {
    this.tasks = this.tasks.filter(x => x.id !== t.id);
  }
}
