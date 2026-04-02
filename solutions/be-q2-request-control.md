# BE Q2 - Request Remote Control Feature

## What I changed

- Extended `IStreamNotificationService` with `SendRemoteControlRequested(...)` and added XML documentation for parameters and behavior.
- Added new `IStreamsService` abstraction with `RequestRemoteControl(Guid streamId, CancellationToken cancellationToken)`.
- Added new `StreamsService` implementation that:
  - resolves current user id via `IClaimsPrincipalProvider`
  - queries `WebRtcStream` by id and eagerly loads `StreamProvider.ProviderConfiguration` via EF Core `Include`/`ThenInclude`
  - throws `ApiException` with explicit statuses/messages for each rule failure:
    - stream not found -> `404 NotFound`
    - user is not `ConsumedById` -> `403 Forbidden`
    - stream not connected -> `409 Conflict`
    - provider remote access not enabled -> `403 Forbidden`
    - provider connection id missing -> `409 Conflict`
  - invokes `streamNotificationService.SendRemoteControlRequested(...)` on success
- Replaced controller placeholder/TODO implementation with a thin endpoint that delegates to `IStreamsService` and returns `NoContent()`.
- Updated app wiring in `Program.cs`:
  - `AddControllers()`
  - `AddScoped<IStreamsService, StreamsService>()`
  - `MapControllers()`

## Why

- Keeps HTTP/controller concerns separate from domain validation logic.
- Makes rule failures explicit and debuggable through precise status codes/messages.
- Improves maintainability and testability through interface-based service boundaries.
