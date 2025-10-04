using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Nethereum.Signer;
using Web3Api.Data;
using Web3Api.Dtos;
using Web3Api.Models;

namespace Web3Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly ILogger<AuthController> _logger;

        public AuthController(AppDbContext context, ILogger<AuthController> logger)
        {
            _context = context;
            _logger = logger;
        }
        // 1️⃣ Step: request message (nonce)
        [HttpPost("request-message")]
        public IActionResult RequestMessage([FromBody] WalletDto dto)
        {
            if (string.IsNullOrEmpty(dto.Address))
                return BadRequest("Wallet address required");

            // generate random nonce
            var nonce = Guid.NewGuid().ToString("N");
            HttpContext.Session.SetString("nonce", nonce);
            HttpContext.Session.SetString("address", dto.Address);

            var message = $"Please sign this message to login. Nonce: {nonce}";
            return Ok(new { message });
        }
        // 2️⃣ Step: verify signature
        [HttpPost("verify")]
        public async Task<IActionResult> Verify([FromBody] VerifyWalletDto dto)
        {
            var sessionNonce = HttpContext.Session.GetString("nonce");
            var sessionAddress = HttpContext.Session.GetString("address");

            if (sessionNonce == null || sessionAddress == null)
                return Unauthorized("Session expired, retry login.");

            var signer = new EthereumMessageSigner();
            var recoveredAddress = signer.EncodeUTF8AndEcRecover(dto.Message, dto.Signature);

            if (!string.Equals(recoveredAddress, dto.Address, StringComparison.OrdinalIgnoreCase))
                return Unauthorized("Invalid signature");

            // check or register user
            var user = await _context.Users.FirstOrDefaultAsync(x => x.WalletAddress == dto.Address);
            if (user == null)
            {
                user = new User { WalletAddress = dto.Address };
                _context.Users.Add(user);
                await _context.SaveChangesAsync();
            }

            // store in session (server-managed)
            HttpContext.Session.SetString("wallet", dto.Address);

            return Ok(new { success = true, user });
        }
        // 3️⃣ Step: get current user profile
        [HttpGet("profile")]
        public async Task<IActionResult> GetProfile()
        {
            var walletAddress = HttpContext.Session.GetString("wallet");
            if (string.IsNullOrEmpty(walletAddress))
                return Unauthorized("Not authenticated");

            var user = await _context.Users.FirstOrDefaultAsync(x => x.WalletAddress == walletAddress);
            if (user == null)
                return NotFound("User not found");

            return Ok(user);
        }

        // 4️⃣ Step: logout
        [HttpPost("logout")]
        public IActionResult Logout()
        {
            HttpContext.Session.Clear();
            return Ok(new { success = true });
        }

    }
}
