using Microsoft.AspNetCore.Mvc;
using HealthcareSystem.Models;
using HealthcareSystem.Interfaces;

namespace HealthcareSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AppointmentController : ControllerBase
    {
        private readonly IAppointmentRepository _appointmentRepository;

        public AppointmentController(IAppointmentRepository appointmentRepository)
        {
            _appointmentRepository = appointmentRepository;
        }

        [HttpPost]
        public async Task<ActionResult<Appointment>> BookAppointment([FromBody] AppointmentRequest request)
        {
            var appointment = new Appointment
            {
                PatientId = request.PatientId,
                DoctorName = request.DoctorName,
                AppointmentDate = request.PreferredDate,
                Reason = request.Reason,
                Status = "Scheduled"
            };

            var createdAppointment = await _appointmentRepository.CreateAsync(appointment);
            return CreatedAtAction(nameof(GetAppointment), new { id = createdAppointment.Id }, createdAppointment);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Appointment>> GetAppointment(int id)
        {
            var appointment = await _appointmentRepository.GetByIdAsync(id);
            return appointment == null ? NotFound() : Ok(appointment);
        }

        [HttpGet("patient/{patientId}")]
        public async Task<ActionResult<List<Appointment>>> GetPatientAppointments(int patientId)
        {
            var appointments = await _appointmentRepository.GetByPatientIdAsync(patientId);
            return Ok(appointments);
        }

        [HttpGet]
        public async Task<ActionResult<List<Appointment>>> GetAllAppointments()
        {
            var appointments = await _appointmentRepository.GetAllAsync();
            return Ok(appointments);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<Appointment>> UpdateAppointment(int id, [FromBody] Appointment appointment)
        {
            if (id != appointment.Id) return BadRequest();
            var updatedAppointment = await _appointmentRepository.UpdateAsync(appointment);
            return Ok(updatedAppointment);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteAppointment(int id)
        {
            await _appointmentRepository.DeleteAsync(id);
            return NoContent();
        }
    }
}