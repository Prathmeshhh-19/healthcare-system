import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Appointment, AppointmentRequest } from '../../models/appointment.model';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="appointments-container">
      <div class="header">
        <h1>Appointment Management</h1>
        <button class="btn-primary" (click)="showBookForm = !showBookForm">
          {{showBookForm ? 'Cancel' : 'Book Appointment'}}
        </button>
      </div>

      <div class="book-appointment-form" *ngIf="showBookForm">
        <h2>Book New Appointment</h2>
        <form (ngSubmit)="bookAppointment()" #appointmentForm="ngForm">
          <div class="form-group">
            <label>Patient</label>
            <select [(ngModel)]="newAppointment.patientId" name="patientId" required>
              <option value="">Select Patient</option>
              <option *ngFor="let patient of patients" [value]="patient.id">
                {{patient.name}}
              </option>
            </select>
          </div>
          <div class="form-group">
            <label>Doctor Name</label>
            <input type="text" [(ngModel)]="newAppointment.doctorName" name="doctorName" required>
          </div>
          <div class="form-group">
            <label>Preferred Date & Time</label>
            <input type="datetime-local" [(ngModel)]="newAppointment.preferredDate" name="preferredDate" required>
          </div>
          <div class="form-group">
            <label>Reason</label>
            <textarea [(ngModel)]="newAppointment.reason" name="reason" rows="3" required></textarea>
          </div>
          <button type="submit" class="btn-primary" [disabled]="!appointmentForm.valid">Book Appointment</button>
        </form>
      </div>

      <div class="appointments-list">
        <div class="appointment-card" *ngFor="let appointment of appointments">
          <div class="appointment-header">
            <div class="appointment-status" [class]="'status-' + appointment.status.toLowerCase()">
              {{appointment.status}}
            </div>
            <div class="appointment-date">
              {{appointment.appointmentDate | date:'medium'}}
            </div>
          </div>
          <div class="appointment-body">
            <h3>Dr. {{appointment.doctorName}}</h3>
            <p><strong>Patient ID:</strong> {{appointment.patientId}}</p>
            <p><strong>Reason:</strong> {{appointment.reason}}</p>
          </div>
          <div class="appointment-actions">
            <button class="btn-secondary" (click)="updateStatus(appointment, 'Completed')" 
                    *ngIf="appointment.status === 'Scheduled'">Complete</button>
            <button class="btn-warning" (click)="updateStatus(appointment, 'Cancelled')" 
                    *ngIf="appointment.status === 'Scheduled'">Cancel</button>
            <button class="btn-danger" (click)="deleteAppointment(appointment.id)">Delete</button>
          </div>
        </div>
      </div>

      <div class="no-appointments" *ngIf="appointments.length === 0">
        <p>No appointments found. Book your first appointment to get started!</p>
      </div>
    </div>
  `,
  styles: [`
    .appointments-container {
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

    .book-appointment-form {
      background: white;
      padding: 2rem;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      margin-bottom: 2rem;
    }

    .book-appointment-form h2 {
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

    .form-group input, .form-group select, .form-group textarea {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
      outline: none;
      border-color: #667eea;
    }

    .appointments-list {
      display: grid;
      gap: 1.5rem;
    }

    .appointment-card {
      background: white;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      overflow: hidden;
    }

    .appointment-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .appointment-status {
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: bold;
      text-transform: uppercase;
    }

    .status-scheduled {
      background: #28a745;
    }

    .status-completed {
      background: #17a2b8;
    }

    .status-cancelled {
      background: #dc3545;
    }

    .appointment-date {
      font-weight: 500;
    }

    .appointment-body {
      padding: 1.5rem;
    }

    .appointment-body h3 {
      color: #2c3e50;
      margin: 0 0 1rem 0;
    }

    .appointment-body p {
      margin: 0.5rem 0;
      color: #7f8c8d;
    }

    .appointment-actions {
      padding: 1rem 1.5rem;
      background: #f8f9fa;
      display: flex;
      gap: 0.5rem;
    }

    .btn-primary, .btn-secondary, .btn-danger, .btn-warning {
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

    .btn-warning {
      background: #ffc107;
      color: #212529;
    }

    .btn-danger {
      background: #dc3545;
      color: white;
    }

    .btn-primary:hover, .btn-secondary:hover, .btn-danger:hover, .btn-warning:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .no-appointments {
      text-align: center;
      padding: 3rem;
      color: #7f8c8d;
    }
  `]
})
export class AppointmentsComponent implements OnInit {
  appointments: Appointment[] = [];
  patients: Patient[] = [];
  showBookForm = false;
  newAppointment: AppointmentRequest = {
    patientId: 0,
    doctorName: '',
    preferredDate: '',
    reason: ''
  };

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadAppointments();
    this.loadPatients();
  }

  loadAppointments() {
    this.apiService.getAppointments().subscribe({
      next: (appointments) => this.appointments = appointments,
      error: (error) => console.error('Error loading appointments:', error)
    });
  }

  loadPatients() {
    this.apiService.getPatients().subscribe({
      next: (patients) => this.patients = patients,
      error: (error) => console.error('Error loading patients:', error)
    });
  }

  bookAppointment() {
    this.apiService.bookAppointment(this.newAppointment).subscribe({
      next: () => {
        this.loadAppointments();
        this.resetForm();
        this.showBookForm = false;
      },
      error: (error) => console.error('Error booking appointment:', error)
    });
  }

  updateStatus(appointment: Appointment, status: string) {
    const updatedAppointment = { ...appointment, status };
    this.apiService.updateAppointment(updatedAppointment).subscribe({
      next: () => this.loadAppointments(),
      error: (error) => console.error('Error updating appointment:', error)
    });
  }

  deleteAppointment(id: number) {
    if (confirm('Are you sure you want to delete this appointment?')) {
      this.apiService.deleteAppointment(id).subscribe({
        next: () => this.loadAppointments(),
        error: (error) => console.error('Error deleting appointment:', error)
      });
    }
  }

  resetForm() {
    this.newAppointment = {
      patientId: 0,
      doctorName: '',
      preferredDate: '',
      reason: ''
    };
  }
}