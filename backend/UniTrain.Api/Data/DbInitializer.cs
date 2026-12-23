using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using UniTrain.Api.Models;

namespace UniTrain.Api.Data;

public static class DbInitializer
{
    public static async Task SeedAsync(IServiceProvider services, IConfiguration config, ILogger logger)
    {
        using var scope = services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

        var defaultDepartments = new[]
        {
            new Department { Code = "CS", NameEn = "Computer Science", NameAr = "علم الحاسوب" },
            new Department { Code = "SE", NameEn = "Software Engineering", NameAr = "هندسة البرمجيات" },
            new Department { Code = "CYS", NameEn = "Cybersecurity", NameAr = "الأمن السيبراني" },
            new Department { Code = "AI", NameEn = "Artificial Intelligence", NameAr = "الذكاء الاصطناعي" },
            new Department { Code = "DS", NameEn = "Data Science", NameAr = "علم البيانات" },
            new Department { Code = "NET", NameEn = "Networks", NameAr = "الشبكات" }
        };

        foreach (var dept in defaultDepartments)
        {
            if (!await db.Departments.AnyAsync(d => d.Code == dept.Code))
            {
                db.Departments.Add(dept);
            }
        }
        await db.SaveChangesAsync();

        var adminEmail = config["SeedAdmin:Email"]?.Trim();
        var adminPassword = config["SeedAdmin:Password"];
        if (string.IsNullOrWhiteSpace(adminEmail) || string.IsNullOrWhiteSpace(adminPassword))
        {
            logger.LogWarning("SeedAdmin credentials are not configured in user-secrets/environment. Skipping admin seed.");
            return;
        }

        var normalized = adminEmail.ToLowerInvariant();
        if (!await db.Users.AnyAsync(u => u.Role == UserRole.Admin && (u.Email == normalized || u.Identifier == normalized)))
        {
            var hasher = new PasswordHasher<User>();
            var admin = new User
            {
                Identifier = normalized,
                Email = normalized,
                PasswordHash = string.Empty,
                FullNameEn = config["SeedAdmin:FullNameEn"] ?? "System Administrator",
                FullNameAr = config["SeedAdmin:FullNameAr"] ?? "مدير النظام",
                Role = UserRole.Admin,
                Status = AccountStatus.Active,
                EmailVerified = true
            };
            admin.PasswordHash = hasher.HashPassword(admin, adminPassword);

            db.Users.Add(admin);
            await db.SaveChangesAsync();
            logger.LogInformation("Seeded initial administrator account: {Email}", normalized);
        }
    }
}