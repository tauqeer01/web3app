using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Web3Api.Migrations
{
    /// <inheritdoc />
    public partial class UpdateWalletAddressConstraints : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "WalletAddress",
                table: "Users",
                type: "nvarchar(42)",
                maxLength: 42,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.CreateIndex(
                name: "IX_Users_WalletAddress",
                table: "Users",
                column: "WalletAddress");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Users_WalletAddress",
                table: "Users");

            migrationBuilder.AlterColumn<string>(
                name: "WalletAddress",
                table: "Users",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(42)",
                oldMaxLength: 42);
        }
    }
}
