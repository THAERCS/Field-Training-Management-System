using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;
using Microsoft.IdentityModel.Tokens;
using Scalar.AspNetCore;
using UniTrain.Api.Data;

var builder = WebApplication.CreateBuilder(args);

// Database (SQL Server Express 2025 via Windows Auth)
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? throw new InvalidOperationException("Missing ConnectionStrings:DefaultConnection.");

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(connectionString));

// JWT Authentication (ready for Web Same-Origin & Flutter clients)
var jwtKey = builder.Configuration["Jwt:Key"];
if (string.IsNullOrWhiteSpace(jwtKey) || jwtKey.Length < 32)
{
    throw new InvalidOperationException(
        "Jwt:Key must be at least 32 characters. Configure it with 'dotnet user-secrets set \"Jwt:Key\" \"...\"' or environment variable Jwt__Key.");
}

var jwtIssuer = builder.Configuration["Jwt:Issuer"] ?? "UniTrain.Api";
var jwtAudience = builder.Configuration["Jwt:Audience"] ?? "UniTrain.Client";

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.MapInboundClaims = false;
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = jwtIssuer,
            ValidAudience = jwtAudience,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
            RoleClaimType = "role",
            NameClaimType = "sub",
            ClockSkew = TimeSpan.FromMinutes(1)
        };
    });

builder.Services.AddAuthorization();
builder.Services.AddProblemDetails();
builder.Services.AddControllers();
builder.Services.AddOpenApi();

// Ensure private upload folder exists outside wwwroot / frontend
var uploadsRel = builder.Configuration["Storage:UploadsPath"] ?? "App_Data/Uploads";
var uploadsAbs = Path.GetFullPath(Path.Combine(builder.Environment.ContentRootPath, uploadsRel));
Directory.CreateDirectory(uploadsAbs);

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}
else
{
    app.UseExceptionHandler();
    app.UseHsts();
}

// Security response headers
app.Use(async (context, next) =>
{
    var headers = context.Response.Headers;
    headers["X-Content-Type-Options"] = "nosniff";
    headers["X-Frame-Options"] = "DENY";
    headers["Referrer-Policy"] = "strict-origin-when-cross-origin";
    headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()";

    // Apply CSP to app pages/API (leave /scalar and /openapi free during Dev UI rendering)
    var path = context.Request.Path.Value ?? string.Empty;
    if (!path.StartsWith("/scalar", StringComparison.OrdinalIgnoreCase) &&
        !path.StartsWith("/openapi", StringComparison.OrdinalIgnoreCase))
    {
        headers["Content-Security-Policy"] =
            "default-src 'self'; " +
            "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; " +
            "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://fonts.googleapis.com; " +
            "font-src 'self' https://cdn.jsdelivr.net https://fonts.gstatic.com; " +
            "img-src 'self' data:; " +
            "connect-src 'self'; " +
            "object-src 'none'; " +
            "base-uri 'self'; " +
            "frame-ancestors 'none';";
    }

    await next();
});

app.UseHttpsRedirection();

// Same-Origin hosting of ../frontend (eliminates need for open CORS)
var frontendPath = Path.GetFullPath(Path.Combine(builder.Environment.ContentRootPath, "..", "..", "frontend"));
if (Directory.Exists(frontendPath))
{
    var frontendProvider = new PhysicalFileProvider(frontendPath);
    app.UseDefaultFiles(new DefaultFilesOptions
    {
        FileProvider = frontendProvider,
        DefaultFileNames = ["index.html"]
    });
    app.UseStaticFiles(new StaticFileOptions
    {
        FileProvider = frontendProvider
    });
}

app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

// Run idempotent seed when app starts (skipping design-time EF commands)
await DbInitializer.SeedAsync(app.Services, app.Configuration, app.Logger);

app.Run();