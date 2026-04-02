interface ThirdPartyApiUser {
  id?: string | undefined | null;
  names?: string[] | undefined | null;
  email?: string | undefined | null;
  roles?: ('admin' | 'other')[] | undefined | null;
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
  /**
   * TODO: Refactor this function to be correct, type-safe, robust, and idiomatic.
   * - Identify and fix logical bugs in the existing implementation.
   * - Remove unsafe TypeScript patterns.
   * - Ensure the code handles edge cases like missing or malformed input data.
   * - Improve readability using modern ES6+ features.
   */
  const resUsers = response.data as ThirdPartyApiUser[];
  const outputUsers = [];

  for (let i = 0; i < resUsers.length; i++) {
    const user = resUsers[i]!;
    const firstName = user.names![0]! || '';
    const secondName = user.names![1]! || '';
    const isAdmin = user.names?.indexOf("Admin") ? true : false;

    outputUsers.push({
      id: user.id,
      firstName: firstName,
      lastName: secondName,
      isAdmin
    } as any);
  }

  return outputUsers;
}
