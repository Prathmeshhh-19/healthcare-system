import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard">
      <div class="dashboard-header">
        <h1>Healthcare Dashboard</h1>
        <p>Welcome to your healthcare management system</p>
      </div>
      
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">👥</div>
          <div class="stat-content">
            <h3>{{totalPatients}}</h3>
            <p>Total Patients</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">📅</div>
          <div class="stat-content">
            <h3>{{totalAppointments}}</h3>
            <p>Appointments</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">🩺</div>
          <div class="stat-content">
            <h3>AI</h3>
            <p>Symptom Checker</p>
          </div>
        </div>
      </div>
      
      <div class="quick-actions">
        <h2>Quick Actions</h2>
        <div class="action-grid">
          <a routerLink="/patients" class="action-card">
            <div class="action-icon">👤</div>
            <h3>Manage Patients</h3>
            <p>Add, view, and update patient information</p>
          </a>
          
          <a routerLink="/appointments" class="action-card">
            <div class="action-icon">📋</div>
            <h3>Appointments</h3>
            <p>Schedule and manage appointments</p>
          </a>
          
          <a routerLink="/symptom-checker" class="action-card">
            <div class="action-icon">🔍</div>
            <h3>Symptom Checker</h3>
            <p>AI-powered symptom analysis</p>
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .dashboard-header {
      text-align: center;
      margin-bottom: 3rem;
    }
    
    .dashboard-header h1 {
      color: #2c3e50;
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
    }
    
    .dashboard-header p {
      color: #7f8c8d;
      font-size: 1.1rem;
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }
    
    .stat-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 2rem;
      border-radius: 15px;
      display: flex;
      align-items: center;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }
    
    .stat-icon {
      font-size: 3rem;
      margin-right: 1.5rem;
    }
    
    .stat-content h3 {
      font-size: 2rem;
      margin: 0 0 0.5rem 0;
    }
    
    .stat-content p {
      margin: 0;
      opacity: 0.9;
    }
    
    .quick-actions h2 {
      color: #2c3e50;
      margin-bottom: 1.5rem;
    }
    
    .action-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }
    
    .action-card {
      background: white;
      padding: 2rem;
      border-radius: 15px;
      text-decoration: none;
      color: inherit;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      border: 1px solid #e9ecef;
    }
    
    .action-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 40px rgba(0,0,0,0.15);
    }
    
    .action-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    
    .action-card h3 {
      color: #2c3e50;
      margin-bottom: 0.5rem;
    }
    
    .action-card p {
      color: #7f8c8d;
      margin: 0;
    }
  `]
})
export class DashboardComponent implements OnInit {
  totalPatients = 0;
  totalAppointments = 0;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadStats();
  }

  loadStats() {
    this.apiService.getPatients().subscribe({
      next: (patients) => this.totalPatients = patients.length,
      error: () => this.totalPatients = 0
    });
    
    this.apiService.getAppointments().subscribe({
      next: (appointments) => this.totalAppointments = appointments.length,
      error: () => this.totalAppointments = 0
    });
  }
}