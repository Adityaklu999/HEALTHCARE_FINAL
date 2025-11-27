import React, { Component } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

// Wrapper to use navigate in class component
function withNavigation(Component) {
  return props => <Component {...props} navigate={useNavigate()} />;
}

class AdminDashboard extends Component {
  constructor() {
    super();
    this.state = {
      adminName: 'Admin User'
    };
  }

  handleAddDoctor = () => {
    this.props.navigate('/add-doctor');
  };

  handleBookAppointment = () => {
    this.props.navigate('/book-appointment');
  };

  handleViewAppointments = () => {
    this.props.navigate('/view-appointments');
  };

  handleViewMedicalRecords = () => {
    this.props.navigate('/medical-records');
  };

  handleUserManagement = () => {
    this.props.navigate('/user-management');
  };

  render() {
    const { adminName } = this.state;
    return (
      <div className="admin-dashboard-bg">
        <main className="admin-main">
          <h1 className="welcome-title">Welcome, {adminName}</h1>

          <div className="admin-card">
            <div className="card-title">System Overview</div>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-icon">👨‍⚕</span>
                <span className="stat-number">25</span>
                <span className="stat-label">Active Doctors</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">📅</span>
                <span className="stat-number">48</span>
                <span className="stat-label">Today's Appointments</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">👥</span>
                <span className="stat-number">150</span>
                <span className="stat-label">Registered Patients</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">📋</span>
                <span className="stat-number">320</span>
                <span className="stat-label">Medical Records</span>
              </div>
            </div>
          </div>

          <div className="admin-card">
            <div className="card-title">Doctor Management</div>
            <div>Manage the medical staff and their credentials.</div>
            <div className="button-group">
              <button className="add-doctor-btn" onClick={this.handleAddDoctor}>
                Add New Doctor
              </button>
              <button className="manage-doctors-btn" onClick={this.handleViewAppointments}>
                Manage Doctors
              </button>
            </div>
          </div>

          <div className="admin-card">
            <div className="card-title">User Management</div>
            <div>Manage system users including patients and staff accounts.</div>
            <div className="button-group">
              <button className="add-doctor-btn" onClick={this.handleUserManagement}>
                Manage Users
              </button>
            </div>
          </div>

          <div className="admin-card">
            <div className="card-title">Appointment Management</div>
            <div>Oversee all patient appointments and scheduling.</div>
            <div className="button-group">
              <button className="appointments-btn" onClick={this.handleBookAppointment}>
                Book Appointment
              </button>
              <button className="records-btn" onClick={this.handleViewAppointments}>
                View All Appointments
              </button>
            </div>
          </div>

          <div className="admin-card">
            <div className="card-title">System Analytics</div>
            <div>Monitor system performance and user activity.</div>
            <div className="analytics-grid">
              <div className="analytics-item">
                <span className="analytics-icon">📊</span>
                <span className="analytics-number">98%</span>
                <span className="analytics-label">System Uptime</span>
              </div>
              <div className="analytics-item">
                <span className="analytics-icon">🔒</span>
                <span className="analytics-number">256</span>
                <span className="analytics-label">Active Sessions</span>
              </div>
              <div className="analytics-item">
                <span className="analytics-icon">⚡</span>
                <span className="analytics-number">1.2s</span>
                <span className="analytics-label">Avg Response Time</span>
              </div>
            </div>
          </div>

          <div className="admin-card">
            <div className="card-title">Recent Activity</div>
            <div>Latest system events and user actions.</div>
            <div className="activity-list">
              <div className="activity-item">
                <span className="activity-time">10:30 AM</span>
                <span className="activity-desc">New doctor registered: Dr. Sarah Johnson</span>
              </div>
              <div className="activity-item">
                <span className="activity-time">9:15 AM</span>
                <span className="activity-desc">Patient appointment booked for cardiology</span>
              </div>
              <div className="activity-item">
                <span className="activity-time">8:45 AM</span>
                <span className="activity-desc">Medical record updated for patient ID: 12345</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }
}

export default withNavigation(AdminDashboard);
