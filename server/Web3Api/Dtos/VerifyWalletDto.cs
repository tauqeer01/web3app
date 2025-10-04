using System;

namespace Web3Api.Dtos;

public class VerifyWalletDto
{
    public string Address { get; set; } = string.Empty;
    public string Signature { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
}
