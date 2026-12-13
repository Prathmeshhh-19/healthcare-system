# Healthcare System

A full-stack healthcare management application with an ASP.NET Core 9.0 Web API backend and an Angular 19 frontend.

## Project Structure

- `Backend/HealthcareSystem` — ASP.NET Core 9.0 Web API, Entity Framework Core (SQL Server), and AI Symptom Checker (`AISymptomAnalyzer`)
- `Frontend/HealthSystem` — Angular 19 single-page application

## Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (LTS) and npm
- SQL Server or SQL Server LocalDB

## Configuration (Secrets & Connection Strings)

Sensitive credentials have been removed from source control. Configure your local environment using **User Secrets** (recommended) or an untracked `appsettings.Development.json` file:

### Option 1: .NET User Secrets (Recommended)

From `Backend/HealthcareSystem/HealthcareSystem`:

```bash
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=(localdb)\\mssqllocaldb;Database=HealthcareSystemDb;Trusted_Connection=True;MultipleActiveResultSets=true"
dotnet user-secrets set "AzureOpenAI:ApiKey" "<YOUR_AZURE_OPENAI_API_KEY>"
dotnet user-secrets set "AzureOpenAI:Endpoint" "https://<YOUR_RESOURCE_NAME>.openai.azure.com/"
dotnet user-secrets set "AzureOpenAI:DeploymentName" "<YOUR_DEPLOYMENT_NAME>"
```

### Option 2: Local `appsettings.Development.json`

Create `Backend/HealthcareSystem/HealthcareSystem/appsettings.Development.json` (git-ignored):

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=HealthcareSystemDb;Trusted_Connection=True;MultipleActiveResultSets=true"
  },
  "AzureOpenAI": {
    "ApiKey": "<YOUR_AZURE_OPENAI_API_KEY>",
    "Endpoint": "https://<YOUR_RESOURCE_NAME>.openai.azure.com/",
    "DeploymentName": "<YOUR_DEPLOYMENT_NAME>"
  }
}
```

> **Note:** If `AzureOpenAI:ApiKey` or `AzureOpenAI:Endpoint` is left empty, the Symptom Checker automatically falls back to its built-in rule-based recommendations.

## Running Locally

### Backend

```bash
cd Backend/HealthcareSystem/HealthcareSystem
dotnet restore
dotnet run --launch-profile https
```

The API listens on `https://localhost:5001` (Swagger UI at `https://localhost:5001/swagger`).

### Frontend

```bash
cd Frontend/HealthSystem
npm install
npm start
```

Open `http://localhost:4200/` in your browser.
