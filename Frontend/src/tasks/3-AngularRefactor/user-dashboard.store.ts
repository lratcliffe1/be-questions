import { DestroyRef, Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { BehaviorSubject, Subject, combineLatest, merge, of, timer } from "rxjs";
import { catchError, map, switchMap, tap } from "rxjs/operators";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { User } from "./user.model";

@Injectable()
export class UserDashboardStore {
	private readonly http = inject(HttpClient);
	private readonly destroyRef = inject(DestroyRef);

	private readonly usersSubject = new BehaviorSubject<User[]>([]);
	private readonly loadingSubject = new BehaviorSubject<boolean>(false);
	private readonly errorSubject = new BehaviorSubject<string | null>(null);
	private readonly filterTermSubject = new BehaviorSubject<string>("");
	private readonly refreshSubject = new Subject<void>();

	readonly users$ = this.usersSubject.asObservable();
	readonly loading$ = this.loadingSubject.asObservable();
	readonly error$ = this.errorSubject.asObservable();
	readonly filteredUsers$ = combineLatest([this.users$, this.filterTermSubject]).pipe(
		map(([users, term]) => {
			if (!term) {
				return users;
			}

			return users.filter((user) => user.name.toLowerCase().includes(term) || user.email.toLowerCase().includes(term));
		}),
	);

	constructor() {
		merge(of(void 0), timer(10000, 10000).pipe(map(() => void 0)), this.refreshSubject)
			.pipe(
				switchMap(() => this.fetchUsers()),
				takeUntilDestroyed(this.destroyRef),
			)
			.subscribe();
	}

	setFilterTerm(term: string): void {
		this.filterTermSubject.next(term.trim().toLowerCase());
	}

	refreshUsers(): void {
		this.refreshSubject.next();
	}

	updateStatus(user: User, status: User["status"]): void {
		this.http
			.put(`https://api.example.com/users/${user.id}`, { status })
			.pipe(
				tap(() => {
					this.usersSubject.next(
						this.usersSubject.value.map((currentUser) => (currentUser.id === user.id ? { ...currentUser, status } : currentUser)),
					);
					alert("Status updated!");
				}),
				catchError(() => of(null)),
			)
			.subscribe();
	}

	deleteUser(userId: number): void {
		this.http
			.delete(`https://api.example.com/users/${userId}`)
			.pipe(
				tap(() => {
					this.usersSubject.next(this.usersSubject.value.filter((user) => user.id !== userId));
				}),
				catchError(() => of(null)),
			)
			.subscribe();
	}

	resetPassword(email: string): void {
		this.http
			.post("https://api.example.com/auth/reset", { email })
			.pipe(
				tap(() => {
					alert(`Reset link sent to ${email}`);
				}),
				catchError(() => of(null)),
			)
			.subscribe();
	}

	private fetchUsers() {
		this.loadingSubject.next(true);
		this.errorSubject.next(null);

		return this.http.get<User[]>("https://api.example.com/users").pipe(
			tap((users) => {
				this.usersSubject.next(users);
			}),
			catchError(() => {
				this.errorSubject.next("Failed to load users");
				this.usersSubject.next([]);
				return of([] as User[]);
			}),
			tap(() => {
				this.loadingSubject.next(false);
			}),
		);
	}
}
