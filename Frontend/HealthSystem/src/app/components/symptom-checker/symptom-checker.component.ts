import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { SymptomCheckRequest, SymptomCheckResponse } from '../../models/symptom.model';

@Component({
  selector: 'app-symptom-checker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="symptom-checker-container">
      <div class="header">
        <h1>AI Symptom Checker</h1>
        <p>Get AI-powered analysis of your symptoms</p>
      </div>

      <div class="checker-form">
        <form (ngSubmit)="checkSymptoms()" #symptomForm="ngForm">
          <div class="form-section">
            <h2>Patient Information</h2>
            <div class="form-row">
              <div class="form-group">
                <label>Age</label>
                <input type="number" [(ngModel)]="request.patientAge" name="age" required min="1" max="120">
              </div>
              <div class="form-group">
                <label>Gender</label>
                <select [(ngModel)]="request.gender" name="gender" required>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h2>Symptoms</h2>
            <div class="symptoms-input">
              <div class="symptom-tags">
                <span class="symptom-tag" *ngFor="let symptom of request.symptoms; let i = index">
                  {{symptom}}
                  <button type="button" class="remove-symptom" (click)="removeSymptom(i)">×</button>
                </span>
              </div>
              <div class="add-symptom">
                <input type="text" [(ngModel)]="currentSymptom" name="currentSymptom" 
                       placeholder="Enter a symptom" (keyup.enter)="addSymptom()">
                <button type="button" class="btn-secondary" (click)="addSymptom()" 
                        [disabled]="!currentSymptom.trim()">Add</button>
              </div>
            </div>
          </div>

          <button type="submit" class="btn-primary btn-large" 
                  [disabled]="!symptomForm.valid || request.symptoms.length === 0 || isLoading">
            {{isLoading ? 'Analyzing...' : 'Analyze Symptoms'}}
          </button>
        </form>
      </div>

      <div class="results-section" *ngIf="response">
        <h2>Analysis Results</h2>
        
        <div class="urgency-card" [class]="'urgency-' + response.urgency.toLowerCase()">
          <div class="urgency-icon">⚠️</div>
          <div class="urgency-content">
            <h3>Urgency Level: {{response.urgency}}</h3>
            <p>{{getUrgencyMessage(response.urgency)}}</p>
          </div>
        </div>

        <div class="conditions-card">
          <h3>Possible Conditions</h3>
          <ul class="conditions-list">
            <li *ngFor="let condition of response.possibleConditions">{{condition}}</li>
          </ul>
        </div>

        <div class="recommendation-card">
          <h3>Recommendation</h3>
          <p>{{response.recommendation}}</p>
        </div>

        <div class="disclaimer">
          <p><strong>Disclaimer:</strong> This AI analysis is for informational purposes only and should not replace professional medical advice. Please consult with a healthcare provider for proper diagnosis and treatment.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .symptom-checker-container {
      padding: 2rem;
      max-width: 800px;
      margin: 0 auto;
    }

    .header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .header h1 {
      color: #2c3e50;
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
    }

    .header p {
      color: #7f8c8d;
      font-size: 1.1rem;
    }

    .checker-form {
      background: white;
      padding: 2rem;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      margin-bottom: 2rem;
    }

    .form-section {
      margin-bottom: 2rem;
    }

    .form-section h2 {
      color: #2c3e50;
      margin-bottom: 1rem;
      font-size: 1.3rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-group {
      margin-bottom: 1rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      color: #2c3e50;
      font-weight: 500;
    }

    .form-group input, .form-group select {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .form-group input:focus, .form-group select:focus {
      outline: none;
      border-color: #667eea;
    }

    .symptoms-input {
      border: 2px solid #e9ecef;
      border-radius: 8px;
      padding: 1rem;
      min-height: 120px;
    }

    .symptom-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .symptom-tag {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.9rem;
    }

    .remove-symptom {
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      font-size: 1.2rem;
      padding: 0;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .remove-symptom:hover {
      background: rgba(255,255,255,0.2);
    }

    .add-symptom {
      display: flex;
      gap: 0.5rem;
    }

    .add-symptom input {
      flex: 1;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 6px;
    }

    .btn-primary, .btn-secondary {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .btn-secondary {
      background: #6c757d;
      color: white;
    }

    .btn-large {
      width: 100%;
      padding: 1rem 2rem;
      font-size: 1.1rem;
    }

    .btn-primary:hover, .btn-secondary:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    .btn-primary:disabled, .btn-secondary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .results-section {
      background: white;
      padding: 2rem;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }

    .results-section h2 {
      color: #2c3e50;
      margin-bottom: 1.5rem;
    }

    .urgency-card {
      display: flex;
      align-items: center;
      padding: 1.5rem;
      border-radius: 10px;
      margin-bottom: 1.5rem;
    }

    .urgency-low {
      background: #d4edda;
      border-left: 4px solid #28a745;
    }

    .urgency-medium {
      background: #fff3cd;
      border-left: 4px solid #ffc107;
    }

    .urgency-high {
      background: #f8d7da;
      border-left: 4px solid #dc3545;
    }

    .urgency-icon {
      font-size: 2rem;
      margin-right: 1rem;
    }

    .urgency-content h3 {
      margin: 0 0 0.5rem 0;
      color: #2c3e50;
    }

    .urgency-content p {
      margin: 0;
      color: #6c757d;
    }

    .conditions-card, .recommendation-card {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 10px;
      margin-bottom: 1.5rem;
    }

    .conditions-card h3, .recommendation-card h3 {
      color: #2c3e50;
      margin-bottom: 1rem;
    }

    .conditions-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .conditions-list li {
      padding: 0.5rem 0;
      border-bottom: 1px solid #e9ecef;
      color: #495057;
    }

    .conditions-list li:last-child {
      border-bottom: none;
    }

    .recommendation-card p {
      color: #495057;
      line-height: 1.6;
      margin: 0;
    }

    .disclaimer {
      background: #e7f3ff;
      border: 1px solid #b3d9ff;
      border-radius: 8px;
      padding: 1rem;
      margin-top: 1.5rem;
    }

    .disclaimer p {
      margin: 0;
      color: #0056b3;
      font-size: 0.9rem;
    }
  `]
})
export class SymptomCheckerComponent {
  request: SymptomCheckRequest = {
    symptoms: [],
    patientAge: 0,
    gender: ''
  };
  
  response: SymptomCheckResponse | null = null;
  currentSymptom = '';
  isLoading = false;

  constructor(private apiService: ApiService) {}

  addSymptom() {
    if (this.currentSymptom.trim() && !this.request.symptoms.includes(this.currentSymptom.trim())) {
      this.request.symptoms.push(this.currentSymptom.trim());
      this.currentSymptom = '';
    }
  }

  removeSymptom(index: number) {
    this.request.symptoms.splice(index, 1);
  }

  checkSymptoms() {
    this.isLoading = true;
    this.response = null;
    
    this.apiService.checkSymptoms(this.request).subscribe({
      next: (response) => {
        this.response = response;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error checking symptoms:', error);
        this.isLoading = false;
      }
    });
  }

  getUrgencyMessage(urgency: string): string {
    switch (urgency.toLowerCase()) {
      case 'low':
        return 'Your symptoms appear to be mild. Monitor your condition and consider consulting a healthcare provider if symptoms persist.';
      case 'medium':
        return 'Your symptoms warrant attention. Consider scheduling an appointment with a healthcare provider soon.';
      case 'high':
        return 'Your symptoms may require immediate medical attention. Please consult a healthcare provider as soon as possible.';
      default:
        return 'Please consult with a healthcare provider for proper evaluation.';
    }
  }
}