using Microsoft.EntityFrameworkCore;
using Web3Api.Data;
using Web3Api.Middleware;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

// Add Entity Framework
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Add controllers
builder.Services.AddControllers();

// Add memory cache for sessions
builder.Services.AddMemoryCache();
builder.Services.AddDistributedMemoryCache();

builder.Services.AddSession(options =>
{
    options.Cookie.Name = ".web3app.Session";
    options.IdleTimeout = TimeSpan.FromMinutes(30);
    options.Cookie.HttpOnly = true;
    options.Cookie.SameSite = SameSiteMode.None; // important for cross-site
    options.Cookie.SecurePolicy = CookieSecurePolicy.Always; // use Always in prod (https)
    options.Cookie.IsEssential = true;
});

// Allow access to HttpContext in services if needed
builder.Services.AddHttpContextAccessor();

// CORS for frontend (allow credentials)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "http://localhost:3001", "http://localhost:5173") // Common frontend ports
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

// Authorization
builder.Services.AddAuthorization();

// Configure forwarded headers for reverse proxy support
builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = Microsoft.AspNetCore.HttpOverrides.ForwardedHeaders.XForwardedFor | 
                               Microsoft.AspNetCore.HttpOverrides.ForwardedHeaders.XForwardedProto;
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
}

app.UseForwardedHeaders();

// Use CORS before routing
app.UseCors("AllowFrontend");
app.UseHttpsRedirection();
app.UseSession();
// Use the wallet-to-user middleware
app.UseWalletSession();
app.UseRouting();

app.UseAuthorization();
// Map controllers
app.MapControllers();

app.Run();


