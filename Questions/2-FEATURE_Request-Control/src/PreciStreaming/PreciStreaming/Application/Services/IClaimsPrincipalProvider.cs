namespace PreciStreaming.Application.Services;

/// <summary>
/// Provides access to the current user's claims principal.
/// </summary>
public interface IClaimsPrincipalProvider
{
    /// <summary>
    /// Gets the unique identifier of the currently authenticated user.
    /// </summary>
    /// <returns>The unique identifier of the user.</returns>
    Guid GetCurrentUserId();
}