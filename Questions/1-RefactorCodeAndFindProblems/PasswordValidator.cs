namespace Valid;

/// <summary>
/// Static password validation utility.
/// </summary>
public static class PasswordValidator
{
    private const int MinimumPasswordLength = 8;

    /// <summary>
    /// Validates the specified password against the following rules:
    ///  1 - must have at least eight characters
    ///  2 - must contain at least one lower letter
    ///  3 - must contain at least one uppercase letter
    ///  4 - must contain at least one number
    /// </summary>
    /// <param name="password">The password to validate.</param>
    /// <returns>true if the specified password satisfies all rules; otherwise, false.</returns>
    public static bool ValidatePassword(string? password)
    {
        if (string.IsNullOrEmpty(password) || password.Length < MinimumPasswordLength)
        {
            return false;
        }

        bool hasUppercase = false;
        bool hasLowercase = false;
        bool hasDigit = false;

        foreach (char character in password)
        {
            if (char.IsUpper(character))
            {
                hasUppercase = true;
            }
            else if (char.IsLower(character))
            {
                hasLowercase = true;
            }
            else if (char.IsDigit(character))
            {
                hasDigit = true;
            }

            if (hasUppercase && hasLowercase && hasDigit)
            {
                return true;
            }
        }

        return false;
    }
}
