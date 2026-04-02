namespace PreciStreaming.Domain.Models;

/// <summary>
/// Represents a stream provider.
/// </summary>
public class StreamProvider
{
    /// <summary>
    /// Gets or sets the unique identifier of the provider.
    /// </summary>
    public Guid Id { get; set; }

    /// <summary>
    /// Gets or sets the provider configuration.
    /// </summary>
    public ProviderConfiguration ProviderConfiguration { get; set; } = null!;
}