using Microsoft.AspNetCore.Mvc;
using HealthcareSystem.Models;
using HealthcareSystem.Services;

namespace HealthcareSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SymptomCheckerController : ControllerBase
    {
        private readonly AISymptomAnalyzer _aiAnalyzer;

        public SymptomCheckerController(AISymptomAnalyzer aiAnalyzer)
        {
            _aiAnalyzer = aiAnalyzer;
        }

        [HttpPost("check")]
        public async Task<ActionResult<SymptomCheckResponse>> CheckSymptoms([FromBody] SymptomCheckRequest request)
        {
            var response = await _aiAnalyzer.AnalyzeSymptomsAsync(request);
            return Ok(response);
        }
    }
}