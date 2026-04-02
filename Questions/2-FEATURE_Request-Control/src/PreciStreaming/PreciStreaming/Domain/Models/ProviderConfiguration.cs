namespace PreciStreaming.Domain.Models;

/// <summary>
/// Represents the provider configuration.
/// </summary>
public class ProviderConfiguration
{
    /// <summary>
    /// Gets or sets the user identifier.
    /// </summary>
    public Guid UserId { get; set; }

    /// <summary>
    /// Gets or sets a value indicating whether remote access is enabled.
    /// </summary>
    public bool? RemoteAccess { get; set; } 
}