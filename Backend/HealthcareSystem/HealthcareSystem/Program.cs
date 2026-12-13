using Microsoft.EntityFrameworkCore;
using HealthcareSystem.Data;
using HealthcareSystem.Interfaces;
using HealthcareSystem.Repositories;
using HealthcareSystem.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Add Entity Framework
builder.Services.AddDbContext<HealthcareDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Add Repositories
builder.Services.AddScoped<IPatientRepository, PatientRepository>();
builder.Services.AddScoped<IAppointmentRepository, AppointmentRepository>();
builder.Services.AddScoped<ISymptomRepository, SymptomRepository>();

// Add AI Service
builder.Services.AddScoped<AISymptomAnalyzer>(provider =>
    new AISymptomAnalyzer(
        builder.Configuration["AzureOpenAI:ApiKey"] ?? "",
        builder.Configuration["AzureOpenAI:Endpoint"] ?? "",
        builder.Configuration["AzureOpenAI:DeploymentName"] ?? ""));

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Apply migrations
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<HealthcareDbContext>();
    context.Database.Migrate();
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowAll");
app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
