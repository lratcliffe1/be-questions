import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { interval } from 'rxjs';
import { User } from './user.model';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.Default,
  template: `
    <div class="dashboard">
      <h1>User Management</h1>
      
      <div class="filters">
        <input type="text" placeholder="Filter by name..." (input)="onFilter($event)">
        <button (click)="loadUsers()">Refresh Data</button>
      </div>

      <div *ngIf="loading">Loading users...</div>
      
      <div *ngIf="error" class="error">
        {{ error }}
      </div>

      <table *ngIf="!loading && !error">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let user of filteredUsers">
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td>
              <span [class.badge-admin]="user.role === 'admin'">
                {{ user.role | uppercase }}
              </span>
            </td>
            <td>
              <select (change)="updateStatus(user, $event)">
                <option [selected]="user.status === 'active'">active</option>
                <option [selected]="user.status === 'inactive'">inactive</option>
              </select>
            </td>
            <td>
              <button (click)="deleteUser(user.id)">Delete</button>
              <button *ngIf="user.role === 'admin'" (click)="resetPassword(user.email)">
                Reset Password
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class UserDashboardComponent implements OnInit {
  /**
   * TODO: 
   * This component works, but it's fragile and hard to extend. 
   * Refactor this feature to meet modern Angular architectural standards.
   * 
   * Your goal is to improve:
   * - Testability: Can individual parts be tested in isolation?
   * - Reusability: Can the UI components be used elsewhere?
   * - Readability: Is the business logic separated from the view logic?
   * - Maintainability: Are we using declarative patterns effectively?
   */

  users: User[] = [];
  filteredUsers: User[] = [];
  loading = false;
  error: string | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadUsers();

    // Background polling for real-time updates (e.g. status changes from other users)
    // NOTE: This runs every 10 seconds.
    interval(10000).subscribe(() => {
      console.log('Background sync: Checking for updates...');
      this.loadUsers();
    });
  }

  loadUsers() {
    this.loading = true;
    this.error = null;
    
    this.http.get<User[]>('https://api.example.com/users').subscribe({
      next: (data) => {
        this.users = data;
        this.filteredUsers = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load users';
        this.loading = false;
      }
    });
  }

  onFilter(event: Event) {
    const term = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredUsers = this.users.filter(u => 
      u.name.toLowerCase().includes(term) || 
      u.email.toLowerCase().includes(term)
    );
  }

  updateStatus(user: User, event: Event) {
    const newStatus = (event.target as HTMLSelectElement).value as typeof user.status;
    this.http.put(`https://api.example.com/users/${user.id}`, { status: newStatus })
      .subscribe(() => {
        user.status = newStatus;
        alert('Status updated!');
      });
  }

  deleteUser(id: number) {
    if (confirm('Are you sure?')) {
      this.http.delete(`https://api.example.com/users/${id}`).subscribe(() => {
        this.users = this.users.filter(u => u.id !== id);
        this.filteredUsers = this.filteredUsers.filter(u => u.id !== id);
      });
    }
  }

  resetPassword(email: string) {
    this.http.post('https://api.example.com/auth/reset', { email }).subscribe(() => {
      alert('Reset link sent to ' + email);
    });
  }
}
