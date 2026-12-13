using HealthcareSystem.Data;
using HealthcareSystem.Interfaces;
using HealthcareSystem.Models;
using Microsoft.EntityFrameworkCore;

namespace HealthcareSystem.Repositories
{
    public class SymptomRepository : ISymptomRepository
    {
        private readonly HealthcareDbContext _context;

        public SymptomRepository(HealthcareDbContext context)
        {
            _context = context;
        }

        public async Task<Symptom> CreateAsync(Symptom symptom)
        {
            _context.Symptoms.Add(symptom);
            await _context.SaveChangesAsync();
            return symptom;
        }

        public async Task<Symptom?> GetByIdAsync(int id)
        {
            return await _context.Symptoms.FindAsync(id);
        }

        public async Task<List<Symptom>> GetAllAsync()
        {
            return await _context.Symptoms.ToListAsync();
        }

        public async Task<Symptom> UpdateAsync(Symptom symptom)
        {
            _context.Symptoms.Update(symptom);
            await _context.SaveChangesAsync();
            return symptom;
        }

        public async Task DeleteAsync(int id)
        {
            var symptom = await _context.Symptoms.FindAsync(id);
            if (symptom != null)
            {
                _context.Symptoms.Remove(symptom);
                await _context.SaveChangesAsync();
            }
        }
    }
}