import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="patients-container">
      <div class="header">
        <h1>Patient Management</h1>
        <button class="btn-primary" (click)="showAddForm = !showAddForm">
          {{showAddForm ? 'Cancel' : 'Add Patient'}}
        </button>
      </div>

      <div class="add-patient-form" *ngIf="showAddForm">
        <h2>Add New Patient</h2>
        <form (ngSubmit)="addPatient()" #patientForm="ngForm">
          <div class="form-group">
            <label>Name</label>
            <input type="text" [(ngModel)]="newPatient.name" name="name" required>
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="newPatient.email" name="email" required>
          </div>
          <div class="form-group">
            <label>Phone</label>
            <input type="tel" [(ngModel)]="newPatient.phone" name="phone" required>
          </div>
          <div class="form-group">
            <label>Date of Birth</label>
            <input type="date" [(ngModel)]="newPatient.dateOfBirth" name="dateOfBirth" required>
          </div>
          <button type="submit" class="btn-primary" [disabled]="!patientForm.valid">Add Patient</button>
        </form>
      </div>

      <div class="patients-grid">
        <div class="patient-card" *ngFor="let patient of patients">
          <div class="patient-avatar">{{patient.name.charAt(0)}}</div>
          <div class="patient-info">
            <h3>{{patient.name}}</h3>
            <p><strong>Email:</strong> {{patient.email}}</p>
            <p><strong>Phone:</strong> {{patient.phone}}</p>
            <p><strong>DOB:</strong> {{patient.dateOfBirth | date}}</p>
          </div>
          <div class="patient-actions">
            <button class="btn-secondary" (click)="editPatient(patient)">Edit</button>
            <button class="btn-danger" (click)="deletePatient(patient.id)">Delete</button>
          </div>
        </div>
      </div>

      <div class="no-patients" *ngIf="patients.length === 0">
        <p>No patients found. Add your first patient to get started!</p>
      </div>
    </div>
  `,
  styles: [`
    .patients-container {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .header h1 {
      color: #2c3e50;
      margin: 0;
    }

    .add-patient-form {
      background: white;
      padding: 2rem;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      margin-bottom: 2rem;
    }

    .add-patient-form h2 {
      color: #2c3e50;
      margin-bottom: 1.5rem;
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

    .form-group input {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .form-group input:focus {
      outline: none;
      border-color: #667eea;
    }

    .patients-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 1.5rem;
    }

    .patient-card {
      background: white;
      padding: 1.5rem;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .patient-avatar {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      font-weight: bold;
    }

    .patient-info {
      flex: 1;
    }

    .patient-info h3 {
      margin: 0 0 0.5rem 0;
      color: #2c3e50;
    }

    .patient-info p {
      margin: 0.25rem 0;
      color: #7f8c8d;
      font-size: 0.9rem;
    }

    .patient-actions {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .btn-primary, .btn-secondary, .btn-danger {
      padding: 0.5rem 1rem;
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

    .btn-danger {
      background: #dc3545;
      color: white;
    }

    .btn-primary:hover, .btn-secondary:hover, .btn-danger:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .no-patients {
      text-align: center;
      padding: 3rem;
      color: #7f8c8d;
    }
  `]
})
export class PatientsComponent implements OnInit {
  patients: Patient[] = [];
  showAddForm = false;
  newPatient: Omit<Patient, 'id'> = {
    name: '',
    email: '',
    phone: '',
    dateOfBirth: ''
  };

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadPatients();
  }

  loadPatients() {
    this.apiService.getPatients().subscribe({
      next: (patients) => this.patients = patients,
      error: (error) => console.error('Error loading patients:', error)
    });
  }

  addPatient() {
    this.apiService.createPatient(this.newPatient).subscribe({
      next: () => {
        this.loadPatients();
        this.resetForm();
        this.showAddForm = false;
      },
      error: (error) => console.error('Error adding patient:', error)
    });
  }

  editPatient(patient: Patient) {
    // Implementation for edit functionality
    console.log('Edit patient:', patient);
  }

  deletePatient(id: number) {
    if (confirm('Are you sure you want to delete this patient?')) {
      this.apiService.deletePatient(id).subscribe({
        next: () => this.loadPatients(),
        error: (error) => console.error('Error deleting patient:', error)
      });
    }
  }

  resetForm() {
    this.newPatient = {
      name: '',
      email: '',
      phone: '',
      dateOfBirth: ''
    };
  }
}