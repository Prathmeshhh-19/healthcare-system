using HealthcareSystem.Models;

namespace HealthcareSystem.Interfaces
{
    public interface IPatientRepository
    {
        Task<Patient> CreateAsync(Patient patient);
        Task<Patient?> GetByIdAsync(int id);
        Task<List<Patient>> GetAllAsync();
        Task<Patient> UpdateAsync(Patient patient);
        Task DeleteAsync(int id);
    }
}