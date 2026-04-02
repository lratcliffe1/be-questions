using Microsoft.EntityFrameworkCore;
using PreciStreaming.Domain.Models;
using PreciStreaming.Exceptions;
using System.Net;

namespace PreciStreaming.Application.Services;

public class StreamsService(
  IClaimsPrincipalProvider claimsPrincipalProvider,
  IDbContext dbContext,
  IStreamNotificationService streamNotificationService) : IStreamsService
{
  public async Task RequestRemoteControl(Guid streamId, CancellationToken cancellationToken)
  {
    var userId = claimsPrincipalProvider.GetCurrentUserId();

    var webRtcStream = await dbContext.Set<WebRtcStream>()
      .Where(x => x.Id == streamId)
      .Include(x => x.StreamProvider)
      .ThenInclude(x => x.ProviderConfiguration)
      .FirstOrDefaultAsync(cancellationToken);

    if (webRtcStream is null)
    {
      throw new ApiException("Stream was not found.", HttpStatusCode.NotFound);
    }

    if (webRtcStream.ConsumedById != userId)
    {
      throw new ApiException("Only the current consumer can request control for this stream.", HttpStatusCode.Forbidden);
    }

    if (webRtcStream.ConnectionState != RtcPeerConnectionState.Connected)
    {
      throw new ApiException("Remote control can only be requested for a connected stream.", HttpStatusCode.Conflict);
    }

    if (webRtcStream.StreamProvider?.ProviderConfiguration?.RemoteAccess != true)
    {
      throw new ApiException("The stream provider has not enabled remote access.", HttpStatusCode.Forbidden);
    }

    if (string.IsNullOrWhiteSpace(webRtcStream.ProvidedByConnectionId))
    {
      throw new ApiException("The stream provider is not currently connected.", HttpStatusCode.Conflict);
    }

    await streamNotificationService.SendRemoteControlRequested(
      webRtcStream.ProvidedByConnectionId,
      webRtcStream.Id,
      userId,
      cancellationToken);
  }
}
