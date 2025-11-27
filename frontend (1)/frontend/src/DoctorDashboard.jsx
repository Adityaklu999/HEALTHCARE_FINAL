import React, { Component } from 'react';
import { useNavigate } from 'react-router-dom';
import './DoctorDashboard.css';

// Wrapper to use navigate in class component
function withNavigation(Component) {
  return props => <Component {...props} navigate={useNavigate()} />;
}

class DoctorDashboard extends Component {
  constructor() {
    super();
    this.state = {
      doctorName: 'Dr. John Smith'
    };
  }

  handleViewAppointments = () => {
    this.props.navigate('/view-appointments');
  };

  handleViewMedicalRecords = () => {
    this.props.navigate('/medical-records');
  };

  render() {
    const { doctorName } = this.state;
    return (
      <div className="doctor-dashboard-bg">
        <main className="doctor-main">
          <h1 className="welcome-title">Welcome, {doctorName}</h1>

          <div className="doctor-card">
            <div className="card-title">Today's Overview</div>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-icon">👥</span>
                <span className="stat-number">32</span>
                <span className="stat-label">Active Patients</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">📅</span>
                <span className="stat-number">8</span>
                <span className="stat-label">Today's Appointments</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">📋</span>
                <span className="stat-number">21</span>
                <span className="stat-label">Records Reviewed</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">💊</span>
                <span className="stat-number">5</span>
                <span className="stat-label">Prescriptions Issued</span>
              </div>
            </div>
          </div>

          <div className="doctor-card">
            <div className="card-title">Upcoming Appointments</div>
            <div>Your scheduled patient visits for today.</div>
            <div className="appointments-list">
              <div className="appointment-item">
                <div className="appointment-time">9:00 AM</div>
                <div className="appointment-details">
                  <div className="patient-name">John Smith</div>
                  <div className="appointment-type">General Checkup</div>
                </div>
                <div className="appointment-status">Confirmed</div>
              </div>
              <div className="appointment-item">
                <div className="appointment-time">10:30 AM</div>
                <div className="appointment-details">
                  <div className="patient-name">Sarah Johnson</div>
                  <div className="appointment-type">Cardiology Consultation</div>
                </div>
                <div className="appointment-status">Confirmed</div>
              </div>
              <div className="appointment-item">
                <div className="appointment-time">2:00 PM</div>
                <div className="appointment-details">
                  <div className="patient-name">Mike Davis</div>
                  <div className="appointment-type">Follow-up Visit</div>
                </div>
                <div className="appointment-status">Pending</div>
              </div>
            </div>
            <button className="view-all-btn" onClick={this.handleViewAppointments}>
              View All Appointments
            </button>
          </div>

          <div className="doctor-card">
            <div className="card-title">Patient Management</div>
            <div>Access patient records and medical history.</div>
            <div className="button-group">
              <button className="records-btn" onClick={this.handleViewMedicalRecords}>
                View Medical Records
              </button>
              <button className="prescription-btn" onClick={this.handleViewMedicalRecords}>
                Manage Prescriptions
              </button>
            </div>
          </div>

          <div className="doctor-card">
            <div className="card-title">Medical Alerts</div>
            <div>Important notifications and patient updates.</div>
            <div className="alerts-list">
              <div className="alert-item urgent">
                <span className="alert-icon">🚨</span>
                <span className="alert-text">Patient John Smith has critical vitals - requires immediate attention</span>
              </div>
              <div className="alert-item normal">
                <span className="alert-icon">📝</span>
                <span className="alert-text">Lab results ready for patient Sarah Johnson</span>
              </div>
              <div className="alert-item normal">
                <span className="alert-icon">💊</span>
                <span className="alert-text">Prescription refill request from patient Mike Davis</span>
              </div>
            </div>
          </div>

          <div className="doctor-card">
            <div className="card-title">Quick Actions</div>
            <div>Commonly used medical tools and resources.</div>
            <div className="quick-actions-grid">
              <button className="quick-action-btn">
                <span className="action-icon">📊</span>
                <span>View Charts</span>
              </button>
              <button className="quick-action-btn">
                <span className="action-icon">🔍</span>
                <span>Search Patients</span>
              </button>
              <button className="quick-action-btn">
                <span className="action-icon">📋</span>
                <span>Lab Orders</span>
              </button>
              <button className="quick-action-btn">
                <span className="action-icon">💬</span>
                <span>Consultations</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }
}

export default withNavigation(DoctorDashboard);
