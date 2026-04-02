using Microsoft.AspNetCore.Mvc;
using PreciStreaming.Application.Services;

namespace PreciStreaming.Controllers;

/// <summary>
/// Controller for managing WebRTC streams.
/// </summary>
/// <remarks>
/// Initializes a new instance of the <see cref="StreamsController"/> class.
/// </remarks>
[ApiController]
[Route("api/[controller]")]
public class StreamsController(IStreamsService streamService) : ControllerBase
{
    private readonly IStreamsService streamService = streamService;

    /// <summary>
    /// Requests remote control for a specific stream.
    /// </summary>
    /// <param name="streamId">The unique identifier of the stream.</param>
    /// <param name="cancellationToken">A <see cref="CancellationToken"/> to observe while waiting for the task to complete.</param>
    /// <returns>A task that represents the asynchronous operation, returning an <see cref="IActionResult"/>.</returns>
    [HttpPost("{streamId:guid}/request-control")]
    public async Task<IActionResult> RequestRemoteControl(Guid streamId, CancellationToken cancellationToken)
    {
        await streamService.RequestRemoteControl(streamId, cancellationToken);
        return NoContent();
    }
}