namespace PreciStreaming.Application.Services;

public interface IStreamsService
{
    /// <summary>
    /// Requests remote control for a specific stream.
    /// </summary>
    /// <param name="streamId">The ID of the stream.</param>
    /// <param name="cancellationToken">The cancellation token.</param>
    /// <returns>A task representing the asynchronous operation.</returns>
    Task RequestRemoteControl(Guid streamId, CancellationToken cancellationToken);
}
