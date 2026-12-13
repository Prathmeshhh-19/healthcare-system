using HealthcareSystem.Models;

namespace HealthcareSystem.Interfaces
{
    public interface IAppointmentRepository
    {
        Task<Appointment> CreateAsync(Appointment appointment);
        Task<Appointment?> GetByIdAsync(int id);
        Task<List<Appointment>> GetAllAsync();
        Task<List<Appointment>> GetByPatientIdAsync(int patientId);
        Task<Appointment> UpdateAsync(Appointment appointment);
        Task DeleteAsync(int id);
    }
}