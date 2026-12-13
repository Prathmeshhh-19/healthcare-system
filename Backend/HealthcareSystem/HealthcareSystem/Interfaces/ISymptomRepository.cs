using HealthcareSystem.Models;

namespace HealthcareSystem.Interfaces
{
    public interface ISymptomRepository
    {
        Task<Symptom> CreateAsync(Symptom symptom);
        Task<Symptom?> GetByIdAsync(int id);
        Task<List<Symptom>> GetAllAsync();
        Task<Symptom> UpdateAsync(Symptom symptom);
        Task DeleteAsync(int id);
    }
}