namespace Web3Api.Middleware;

public static class WalletSessionMiddlewareExtensions
{
    public static IApplicationBuilder UseWalletSession(this IApplicationBuilder builder)
    {
        return builder.UseMiddleware<WalletSessionMiddleware>();
    }
}