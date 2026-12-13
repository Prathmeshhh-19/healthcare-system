namespace HealthcareSystem.Models
{
    public class Appointment
    {
        public int Id { get; set; }
        public int PatientId { get; set; }
        public string DoctorName { get; set; } = string.Empty;
        public DateTime AppointmentDate { get; set; }
        public string Reason { get; set; } = string.Empty;
        public string Status { get; set; } = "Scheduled";
    }

    public class AppointmentRequest
    {
        public int PatientId { get; set; }
        public string DoctorName { get; set; } = string.Empty;
        public DateTime PreferredDate { get; set; }
        public string Reason { get; set; } = string.Empty;
    }
}