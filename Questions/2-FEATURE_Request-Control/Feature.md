***

# Candidate Handout: PreciPoint Coding Challenge
**Time Limit:** 45 Minutes
**Role:** Full Stack Software Engineer (Cloud)
**Focus:** Backend (.NET Core, EF Core, SignalR, Clean Architecture)

## Scenario
PreciPoint digitizes microscopy workflows. In our `iO:Stream` application, a **Stream Provider** (the microscope operator) streams a live feed to a **Stream Consumer** (a remote pathologist/doctor).

We are building a new collaborative feature: **"Request Remote Access"**.
While viewing a stream, a Consumer can click a button to request mouse/pointer control over the microscope. The backend must validate this HTTP request and, if valid, send a real-time SignalR notification to the Provider.

## Provided Sandbox
Assume the following simplified interfaces and domain models already exist in our .NET Core project:

```csharp
public enum RtcPeerConnectionState { New, Connecting, Connected, Disconnected, Failed, Closed }

public class WebRtcStream 
{
    public Guid Id { get; set; }
    public string ProvidedByConnectionId { get; set; } // The SignalR connection ID of the provider
    public Guid ProvidedById { get; set; }
    public StreamProvider StreamProvider { get; set; }
    public Guid? ConsumedById { get; set; }
    public RtcPeerConnectionState? ConnectionState { get; set; }
}

public class StreamProvider 
{
    public Guid Id { get; set; }
    public ProviderConfiguration ProviderConfiguration { get; set; }
}

public class ProviderConfiguration 
{
    public Guid UserId { get; set; }
    public bool? RemoteAccess { get; set; } // True if the provider allows remote mouse control
}

// Gives access to the database using EF Core
public interface IDbContext 
{
    DbSet<T> Set<T>() where T : class;
    Task<int> SaveChangesAsync(CancellationToken cancellationToken);
}

// Retrieves the authenticated user's ID
public interface IClaimsPrincipalProvider 
{
    Guid GetCurrentUserId();
}

// Wraps SignalR calls to notify clients
public interface IStreamNotificationService 
{
    // You will add a method here
}

// Custom Exception for our API
public class ApiException : Exception 
{
    public HttpStatusCode StatusCode { get; }
    public ApiException(string message, HttpStatusCode statusCode) : base(message) { StatusCode = statusCode; }
}
```

---

## Your Tasks
Please write C# code to implement the following three deliverables. You do not need to compile this code; syntactically correct C# pseudo-code is acceptable.

### 1. API Controller Endpoint
Write an ASP.NET Core controller action that accepts a `POST` request to `/api/Streams/{streamId:guid}/request-control`. The controller should be "thin" and delegate the work to your business logic layer (using either a custom injected Service or MediatR).

### 2. Business Logic Implementation (Service OR MediatR)
Write the business logic that processes this request. You may write a standard Service class (e.g., `RemoteControlService`) **OR** a MediatR Command & Handler.
Your logic must enforce the following **Business Rules**:
1. **Existence & Authorization:** The `WebRtcStream` must exist, and the current user (from `IClaimsPrincipalProvider`) must be the exact `ConsumedById` of that stream.
2. **State Validation:** The stream's `ConnectionState` must currently be `RtcPeerConnectionState.Connected`.
3. **Configuration Check:** The Stream Provider must have `RemoteAccess` set to `true` in their `ProviderConfiguration`.
4. **Failure:** If any check fails, throw an `ApiException` with an appropriate HTTP Status Code and message.
5. **Success:** If all checks pass, trigger a notification to the provider using `IStreamNotificationService`.

### 3. Extend Notification Interfaces
Show how you would extend `IStreamNotificationService` to support sending this notification to the Stream Provider.

---