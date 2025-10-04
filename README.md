# Web3App - .NET 9 API with SQL Server

A modern .NET 9 Web API with SQL Server database running in Docker for testing.

## 🏗️ Architecture

- **.NET 9** Web API
- **Entity Framework Core 9** for data access
- **SQL Server 2022** running in Docker
- **OpenAPI/Swagger** for API documentation
- **RESTful API** design

## 🚀 Getting Started

### Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0)
- [Docker](https://www.docker.com/get-started)

### Setup Instructions

1. **Start the SQL Server Database**
   ```bash
   docker-compose up -d sqlserver
   ```

2. **Apply Database Migrations**
   ```bash
   cd server/Web3Api
   dotnet ef database update
   ```

3. **Run the API**
   ```bash
   dotnet run --urls="http://localhost:5101"
   ```

## 📊 Database Configuration

The SQL Server instance runs with these settings:
- **Port:** 1433
- **Username:** sa
- **Password:** YourStrong@Password123
- **Database:** Web3AppDb

Connection string is configured in `appsettings.json` and `appsettings.Development.json`.

## 🔗 API Endpoints

### Users API
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Sample User Object
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com"
}
```

### Weather Forecast (Sample)
- `GET /weatherforecast` - Get sample weather data

## 🧪 Testing the API

### Create a User
```bash
curl -X POST http://localhost:5101/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john.doe@example.com"}'
```

### Get All Users
```bash
curl -X GET http://localhost:5101/api/users
```

### Get User by ID
```bash
curl -X GET http://localhost:5101/api/users/1
```

## 🛠️ Development

### Add New Migration
```bash
dotnet ef migrations add MigrationName
```

### Update Database
```bash
dotnet ef database update
```

### Build Project
```bash
dotnet build
```

## 🐳 Docker Commands

### Start Services
```bash
docker-compose up -d
```

### Stop Services
```bash
docker-compose down
```

### View Logs
```bash
docker-compose logs sqlserver
```

## 📝 Project Structure

```
server/Web3Api/
├── Controllers/          # API Controllers
│   └── UsersController.cs
├── Data/                 # Database Context
│   └── AppDbContext.cs
├── Models/               # Data Models
│   └── User.cs
├── Migrations/           # EF Core Migrations
├── Properties/           # Launch Settings
├── Program.cs            # Application Entry Point
└── *.csproj             # Project File
```

## 🔧 Configuration

Key configuration files:
- `appsettings.json` - Production settings
- `appsettings.Development.json` - Development settings
- `docker-compose.yml` - Docker services configuration

## 🚨 Security Notes

**For Production:**
- Change the SQL Server SA password
- Use proper authentication methods
- Configure HTTPS properly
- Implement proper validation and error handling
- Add authentication and authorization

## 📚 Technologies Used

- .NET 9
- ASP.NET Core Web API
- Entity Framework Core 9
- SQL Server 2022
- Docker & Docker Compose
- OpenAPI/Swagger