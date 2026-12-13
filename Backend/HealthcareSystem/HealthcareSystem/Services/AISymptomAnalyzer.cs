using HealthcareSystem.Models;
using System.Text;
using System.Text.Json;

namespace HealthcareSystem.Services
{
    public class AISymptomAnalyzer
    {
        private readonly HttpClient _httpClient;
        private readonly string _apiKey;
        private readonly string _endpoint;

        public AISymptomAnalyzer(string apiKey, string endpoint = "", string deploymentName = "")
        {
            _apiKey = apiKey;
            _endpoint = BuildChatCompletionsEndpoint(endpoint, deploymentName);
            _httpClient = new HttpClient();
            if (!string.IsNullOrWhiteSpace(apiKey))
            {
                _httpClient.DefaultRequestHeaders.Add("api-key", apiKey);
            }
        }

        private static string BuildChatCompletionsEndpoint(string endpoint, string deploymentName)
        {
            if (string.IsNullOrWhiteSpace(endpoint))
            {
                return "";
            }

            if (endpoint.Contains("/chat/completions", StringComparison.OrdinalIgnoreCase))
            {
                return endpoint;
            }

            var trimmedEndpoint = endpoint.TrimEnd('/');
            if (string.IsNullOrWhiteSpace(deploymentName))
            {
                return "";
            }

            return $"{trimmedEndpoint}/openai/deployments/{deploymentName}/chat/completions?api-version=2025-01-01-preview";
        }

        public async Task<SymptomCheckResponse> AnalyzeSymptomsAsync(SymptomCheckRequest request)
        {
            if (string.IsNullOrWhiteSpace(_apiKey) || string.IsNullOrWhiteSpace(_endpoint))
            {
                return GetFallbackResponse(request.Symptoms);
            }

            var prompt = $@"As a medical AI assistant, analyze these symptoms:

Patient Information:
- Symptoms: {string.Join(", ", request.Symptoms)}
- Age: {request.PatientAge}
- Gender: {request.Gender}

Provide:
1. Possible Conditions (2-3 most likely)
2. Urgency Level (High/Medium/Low)
3. Recommendation

This is for informational purposes only.";

            try
            {
                var requestBody = new
                {
                    messages = new[]
                    {
                        new { role = "system", content = "You are a helpful medical AI assistant." },
                        new { role = "user", content = prompt }
                    },
                    max_tokens = 300,
                    temperature = 0.7
                };

                var json = JsonSerializer.Serialize(requestBody);
                var content = new StringContent(json, Encoding.UTF8, "application/json");

                var response = await _httpClient.PostAsync(_endpoint, content);
                
                if (response.IsSuccessStatusCode)
                {
                    var responseContent = await response.Content.ReadAsStringAsync();
                    var aiResponse = ExtractContentFromResponse(responseContent);
                    return ParseAIResponse(aiResponse, request.Symptoms);
                }
                else
                {
                    return GetFallbackResponse(request.Symptoms);
                }
            }
            catch
            {
                return GetFallbackResponse(request.Symptoms);
            }
        }

        private string ExtractContentFromResponse(string responseJson)
        {
            try
            {
                using var doc = JsonDocument.Parse(responseJson);
                return doc.RootElement
                    .GetProperty("choices")[0]
                    .GetProperty("message")
                    .GetProperty("content")
                    .GetString() ?? "";
            }
            catch
            {
                return "";
            }
        }

        private SymptomCheckResponse ParseAIResponse(string aiResponse, List<string> symptoms)
        {
            var response = new SymptomCheckResponse();
            
            if (!string.IsNullOrEmpty(aiResponse))
            {
                // Extract conditions from AI response
                var lines = aiResponse.Split('\n', StringSplitOptions.RemoveEmptyEntries);
                foreach (var line in lines)
                {
                    if (line.ToLower().Contains("condition") || line.ToLower().Contains("possible"))
                    {
                        var conditions = ExtractConditionsFromLine(line);
                        response.PossibleConditions.AddRange(conditions);
                    }
                }
                
                // Extract urgency
                if (aiResponse.ToLower().Contains("high") || aiResponse.ToLower().Contains("urgent"))
                    response.Urgency = "High";
                else if (aiResponse.ToLower().Contains("medium") || aiResponse.ToLower().Contains("moderate"))
                    response.Urgency = "Medium";
                else
                    response.Urgency = "Low";
                
                // Extract recommendation
                response.Recommendation = ExtractRecommendation(aiResponse);
            }
            
            // Fallback logic
            if (!response.PossibleConditions.Any())
            {
                response = GetFallbackResponse(symptoms);
            }

            return response;
        }
        
        private List<string> ExtractConditionsFromLine(string line)
        {
            var conditions = new List<string>();
            var commonConditions = new[] { "flu", "cold", "covid", "pneumonia", "bronchitis", "asthma", "allergy", "migraine", "headache", "infection", "gastritis", "arthritis" };
            
            foreach (var condition in commonConditions)
            {
                if (line.ToLower().Contains(condition))
                {
                    conditions.Add(char.ToUpper(condition[0]) + condition.Substring(1));
                }
            }
            
            return conditions.Any() ? conditions : new List<string> { "General medical consultation needed" };
        }

        private string ExtractRecommendation(string aiResponse)
        {
            var recommendationStart = aiResponse.ToLower().IndexOf("recommend");
            if (recommendationStart > -1)
            {
                var recommendationText = aiResponse.Substring(recommendationStart);
                var endIndex = recommendationText.IndexOf('.', 50);
                if (endIndex > -1)
                    return recommendationText.Substring(0, endIndex + 1);
                else
                    return recommendationText.Length > 200 ? recommendationText.Substring(0, 200) + "..." : recommendationText;
            }
            return "Please consult with a healthcare professional for proper diagnosis and treatment.";
        }

        private SymptomCheckResponse GetFallbackResponse(List<string> symptoms)
        {
            var response = new SymptomCheckResponse();
            
            if (symptoms.Any(s => s.ToLower().Contains("chest") || s.ToLower().Contains("heart")))
            {
                response.PossibleConditions.Add("Cardiac Issue");
                response.Urgency = "High";
                response.Recommendation = "Seek immediate medical attention for chest-related symptoms.";
            }
            else if (symptoms.Any(s => s.ToLower().Contains("fever") || s.ToLower().Contains("cough")))
            {
                response.PossibleConditions.AddRange(new[] { "Viral Infection", "Flu", "Common Cold" });
                response.Urgency = "Medium";
                response.Recommendation = "Rest, stay hydrated, and monitor symptoms. Consult doctor if symptoms worsen.";
            }
            else if (symptoms.Any(s => s.ToLower().Contains("headache") || s.ToLower().Contains("pain")))
            {
                response.PossibleConditions.AddRange(new[] { "Tension Headache", "Migraine" });
                response.Urgency = "Low";
                response.Recommendation = "Rest in a quiet, dark room. Consider over-the-counter pain relief if appropriate.";
            }
            else
            {
                response.PossibleConditions.Add("General consultation recommended");
                response.Urgency = "Low";
                response.Recommendation = "Schedule an appointment with your healthcare provider for proper evaluation.";
            }

            return response;
        }
    }
}