using Microsoft.AspNetCore.Mvc;
using UniTrain.Api.Data;

namespace UniTrain.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Get(CancellationToken ct)
    {
        var dbOk = await db.Database.CanConnectAsync(ct);
        var payload = new
        {
            status = dbOk ? "healthy" : "degraded",
            database = dbOk ? "connected" : "unreachable",
            timestampUtc = DateTime.UtcNow
        };
        return dbOk ? Ok(payload) : StatusCode(StatusCodes.Status503ServiceUnavailable, payload);
    }
}