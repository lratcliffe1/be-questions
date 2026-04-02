namespace PreciStreaming.Domain.Models;

/// <summary>
/// Represents a WebRTC stream.
/// </summary>
public class WebRtcStream 
{
    /// <summary>
    /// Gets or sets the unique identifier of the stream.
    /// </summary>
    public Guid Id { get; set; }

    /// <summary>
    /// Gets or sets the connection ID of the provider.
    /// </summary>
    public string ProvidedByConnectionId { get; set; } = string.Empty;

    /// <summary>
    /// Gets or sets the ID of the provider.
    /// </summary>
    public Guid ProvidedById { get; set; }

    /// <summary>
    /// Gets or sets the stream provider.
    /// </summary>
    public StreamProvider StreamProvider { get; set; } = null!;

    /// <summary>
    /// Gets or sets the ID of the consumer.
    /// </summary>
    public Guid? ConsumedById { get; set; }

    /// <summary>
    /// Gets or sets the state of the connection.
    /// </summary>
    public RtcPeerConnectionState? ConnectionState { get; set; }
}