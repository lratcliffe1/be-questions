interface ThirdPartyApiUser {
	id?: string | undefined | null;
	names?: string[] | undefined | null;
	email?: string | undefined | null;
	roles?: ("admin" | "other")[] | undefined | null;
}

interface ThirdPartyResponse {
	data?: ThirdPartyApiUser[] | undefined;
	error?: string | undefined;
}

interface User {
	id: string;
	firstName?: string;
	secondName?: string;
	email?: string;
	isAdmin: boolean;
}

/**
 * Transforms a third party API response into a list of clean user objects.
 *
 * @param response The raw JSON response from the third party API.
 * @returns A list of users formatted for the UI.
 */
export function transformResponse(response: ThirdPartyResponse): User[] {
	if (response.error) {
		return [];
	}

	const users = response.data ?? [];

	return users.flatMap((user): User[] => {
		const id = user.id?.trim();

		// Invalid records are dropped because User.id is required.
		if (!id) {
			return [];
		}

		const [rawFirstName, rawSecondName] = user.names ?? [];
		const firstName = rawFirstName?.trim();
		const secondName = rawSecondName?.trim();
		const email = user.email?.trim();
		const isAdmin = (user.roles ?? []).includes("admin");

		return [
			{
				id,
				isAdmin,
				...(firstName ? { firstName } : {}),
				...(secondName ? { secondName } : {}),
				...(email ? { email } : {}),
			},
		];
	});
}
