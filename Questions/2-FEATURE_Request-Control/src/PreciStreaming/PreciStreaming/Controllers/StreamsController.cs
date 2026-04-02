using Microsoft.AspNetCore.Mvc;

namespace PreciStreaming.Controllers;

/// <summary>
/// Controller for managing WebRTC streams.
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class StreamsController : ControllerBase
{
    // Note to candidate: You can inject IMediator or a custom Service interface here.
    // private readonly IMediator _mediator;

    /// <summary>
    /// Initializes a new instance of the <see cref="StreamsController"/> class.
    /// </summary>
    public StreamsController()
    {
    }

    /// <summary>
    /// Requests remote control for a specific stream.
    /// </summary>
    /// <param name="streamId">The unique identifier of the stream.</param>
    /// <param name="cancellationToken">A <see cref="CancellationToken"/> to observe while waiting for the task to complete.</param>
    /// <returns>A task that represents the asynchronous operation, returning an <see cref="IActionResult"/>.</returns>
    [HttpPost("{streamId:guid}/request-control")]
    public async Task<IActionResult> RequestRemoteControl(Guid streamId, CancellationToken cancellationToken)
    {
        // TODO 1: Implement this endpoint.
        // Delegate the business logic to a MediatR command OR a dedicated Service.

        throw new NotImplementedException("Candidate implementation goes here.");
    }
}