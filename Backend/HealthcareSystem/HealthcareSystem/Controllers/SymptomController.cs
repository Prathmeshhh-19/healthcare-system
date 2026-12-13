using Microsoft.AspNetCore.Mvc;
using HealthcareSystem.Models;
using HealthcareSystem.Interfaces;

namespace HealthcareSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SymptomController : ControllerBase
    {
        private readonly ISymptomRepository _symptomRepository;

        public SymptomController(ISymptomRepository symptomRepository)
        {
            _symptomRepository = symptomRepository;
        }

        [HttpPost]
        public async Task<ActionResult<Symptom>> CreateSymptom([FromBody] Symptom symptom)
        {
            var createdSymptom = await _symptomRepository.CreateAsync(symptom);
            return CreatedAtAction(nameof(GetSymptom), new { id = createdSymptom.Id }, createdSymptom);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Symptom>> GetSymptom(int id)
        {
            var symptom = await _symptomRepository.GetByIdAsync(id);
            return symptom == null ? NotFound() : Ok(symptom);
        }

        [HttpGet]
        public async Task<ActionResult<List<Symptom>>> GetAllSymptoms()
        {
            var symptoms = await _symptomRepository.GetAllAsync();
            return Ok(symptoms);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<Symptom>> UpdateSymptom(int id, [FromBody] Symptom symptom)
        {
            if (id != symptom.Id) return BadRequest();
            var updatedSymptom = await _symptomRepository.UpdateAsync(symptom);
            return Ok(updatedSymptom);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteSymptom(int id)
        {
            await _symptomRepository.DeleteAsync(id);
            return NoContent();
        }
    }
}