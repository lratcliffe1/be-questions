namespace PreciStreaming.Application.Services;

/// <summary>
/// Service to handle notifications related to WebRTC streams.
/// </summary>
public interface IStreamNotificationService
{
    /// <summary>
    /// Sends a notification to the provider that a remote control request has been made.
    /// </summary>
    /// <param name="providerConnectionId">The connection ID of the provider.</param>
    /// <param name="streamId">The ID of the stream.</param>
    /// <param name="requestedByUserId">The ID of the user that requested the remote control.</param>
    /// <param name="cancellationToken">The cancellation token.</param>
    /// <returns>A task representing the asynchronous operation.</returns>
    Task SendRemoteControlRequested(
        string providerConnectionId,
        Guid streamId,
        Guid requestedByUserId,
        CancellationToken cancellationToken);
}