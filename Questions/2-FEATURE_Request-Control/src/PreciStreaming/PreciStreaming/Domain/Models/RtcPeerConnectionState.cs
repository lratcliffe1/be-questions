namespace PreciStreaming.Domain.Models;

/// <summary>
/// Represents the state of a WebRTC peer connection.
/// </summary>
public enum RtcPeerConnectionState
{
    /// <summary>
    /// Indicates that the WebRTC peer connection has been newly created and is yet to begin the connection process.
    /// </summary>
    New,

    /// <summary>
    /// Indicates that the connection is in the process of being established.
    /// </summary>
    Connecting,

    /// <summary>
    /// Indicates that the connection has been successfully established.
    /// </summary>
    Connected,

    /// <summary>
    /// Indicates that the connection has been disconnected.
    /// </summary>
    Disconnected,

    /// <summary>
    /// Indicates that the connection attempt failed.
    /// </summary>
    Failed,

    /// <summary>
    /// Indicates that the connection has been closed.
    /// </summary>
    Closed
}