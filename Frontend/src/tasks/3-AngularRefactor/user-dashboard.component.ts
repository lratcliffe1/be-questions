import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { startWith } from "rxjs/operators";
import { User } from "./user.model";
import { UserDashboardStore } from "./user-dashboard.store";

@Component({
	selector: "app-user-dashboard",
	standalone: true,
	imports: [CommonModule, ReactiveFormsModule],
	providers: [UserDashboardStore],
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: "./user-dashboard.component.html",
})
export class UserDashboardComponent {
	private readonly store = inject(UserDashboardStore);
	readonly filterControl = new FormControl("", { nonNullable: true });

	readonly filteredUsers$ = this.store.filteredUsers$;
	readonly loading$ = this.store.loading$;
	readonly error$ = this.store.error$;

	constructor() {
		this.filterControl.valueChanges.pipe(startWith(this.filterControl.value), takeUntilDestroyed()).subscribe((term) => {
			this.store.setFilterTerm(term);
		});
	}

	refreshData() {
		this.store.refreshUsers();
	}

	updateStatus(user: User, event: Event) {
		const newStatus = (event.target as HTMLSelectElement).value as typeof user.status;
		this.store.updateStatus(user, newStatus);
	}

	deleteUser(id: number) {
		if (confirm("Are you sure?")) {
			this.store.deleteUser(id);
		}
	}

	resetPassword(email: string) {
		this.store.resetPassword(email);
	}
}
