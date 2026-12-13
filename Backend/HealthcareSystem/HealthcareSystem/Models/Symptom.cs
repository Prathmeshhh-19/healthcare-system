namespace HealthcareSystem.Models
{
    public class Symptom
    {
        public int Id { get; set; }
        public string Description { get; set; } = string.Empty;
        public string Severity { get; set; } = string.Empty;
        public DateTime ReportedDate { get; set; }
    }

    public class SymptomCheckRequest
    {
        public List<string> Symptoms { get; set; } = new();
        public int PatientAge { get; set; }
        public string Gender { get; set; } = string.Empty;
    }

    public class SymptomCheckResponse
    {
        public List<string> PossibleConditions { get; set; } = new();
        public string Recommendation { get; set; } = string.Empty;
        public string Urgency { get; set; } = string.Empty;
    }
}