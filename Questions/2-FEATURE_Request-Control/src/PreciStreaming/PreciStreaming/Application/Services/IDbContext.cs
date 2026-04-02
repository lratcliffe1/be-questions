using Microsoft.EntityFrameworkCore;

namespace PreciStreaming.Application.Services;

/// <summary>
/// Represents the database context for the application.
/// </summary>
public interface IDbContext
{
    /// <summary>
    /// Returns a <see cref="DbSet{T}"/> for the specified entity type.
    /// </summary>
    /// <typeparam name="T">The entity type.</typeparam>
    /// <returns>A <see cref="DbSet{T}"/> for the specified entity type.</returns>
    DbSet<T> Set<T>() where T : class;

    /// <summary>
    /// Asynchronously saves all changes made in this context to the database.
    /// </summary>
    /// <param name="cancellationToken">A <see cref="CancellationToken"/> to observe while waiting for the task to complete.</param>
    /// <returns>A task that represents the asynchronous save operation. The task result contains the number of state entries written to the database.</returns>
    Task<int> SaveChangesAsync(CancellationToken cancellationToken); 
}