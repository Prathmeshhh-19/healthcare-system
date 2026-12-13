# Healthcare System API

A complete healthcare management system built with ASP.NET Core 9.0, Entity Framework, and Repository Pattern.

## Features

- **Patient Management**: Create, read, update, and delete patient records
- **Appointment Booking**: Schedule and manage appointments
- **Symptom Tracking**: Record and manage patient symptoms
- **Symptom Checker**: AI-based symptom analysis and recommendations

## Architecture

- **Repository Pattern**: Clean separation of data access logic
- **Entity Framework Core**: Database operations with SQL Server
- **Dependency Injection**: Loosely coupled components
- **RESTful API**: Standard HTTP methods and status codes

## API Endpoints

### Patients
- `POST /api/patient` - Create a new patient
- `GET /api/patient/{id}` - Get patient by ID
- `GET /api/patient` - Get all patients
- `PUT /api/patient/{id}` - Update patient
- `DELETE /api/patient/{id}` - Delete patient

### Appointments
- `POST /api/appointment` - Book a new appointment
- `GET /api/appointment/{id}` - Get appointment by ID
- `GET /api/appointment` - Get all appointments
- `GET /api/appointment/patient/{patientId}` - Get appointments for a patient
- `PUT /api/appointment/{id}` - Update appointment
- `DELETE /api/appointment/{id}` - Delete appointment

### Symptoms
- `POST /api/symptom` - Record a new symptom
- `GET /api/symptom/{id}` - Get symptom by ID
- `GET /api/symptom` - Get all symptoms
- `PUT /api/symptom/{id}` - Update symptom
- `DELETE /api/symptom/{id}` - Delete symptom

### Symptom Checker
- `POST /api/symptomchecker/check` - Analyze symptoms and get recommendations

## Running the Application

1. Ensure SQL Server LocalDB is installed
2. Run `dotnet restore` to restore packages
3. Run `dotnet build` to build the project
4. Run `dotnet run` to start the application
5. Navigate to `https://localhost:7xxx/swagger` to view the API documentation

## Database

The application uses Entity Framework Code First approach with SQL Server LocalDB. The database is automatically created when the application starts.

## Project Structure

```
HealthcareSystem/
├── Controllers/          # API Controllers
├── Data/                # Database Context
├── Interfaces/          # Repository Interfaces
├── Models/              # Data Models
├── Repositories/        # Repository Implementations
└── Program.cs           # Application Entry Point
```