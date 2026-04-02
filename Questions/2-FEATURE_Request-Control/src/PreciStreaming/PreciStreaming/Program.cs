using PreciStreaming.Application.Services;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddScoped<IStreamsService, StreamsService>();

var app = builder.Build();

app.UseHttpsRedirection();
app.MapControllers();

app.Run();