using System.Security.Claims;

namespace Web3Api.Middleware;

public class WalletSessionMiddleware
{
    private readonly RequestDelegate _next;
    
    public WalletSessionMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        // If session contains wallet, inject it as an authenticated user
        var wallet = context.Session.GetString("wallet");
        if (!string.IsNullOrEmpty(wallet))
        {
            // create claims
            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, wallet),
                new Claim("wallet", wallet),
                new Claim(ClaimTypes.Name, wallet)
            };

            var identity = new ClaimsIdentity(claims, "WalletSession");
            var principal = new ClaimsPrincipal(identity);

            // assign to HttpContext.User so [Authorize] will work
            context.User = principal;
        }

        await _next(context);
    }
}
