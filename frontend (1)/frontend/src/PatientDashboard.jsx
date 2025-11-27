import React, { Component } from 'react';
import { useNavigate } from 'react-router-dom';
import './PatientDashboard.css'; // Using our new dedicated CSS file

// Wrapper to use navigate in class component
function withNavigation(Component) {
  return props => <Component {...props} navigate={useNavigate()} />;
}

class PatientDashboard extends Component {
  constructor() {
    super();
    this.state = {
      patientName: 'Patient User'
    };
  }

  handleBookAppointment = () => {
    this.props.navigate('/book-appointment');
  };

  handleViewAppointments = () => {
    this.props.navigate('/my-appointments');
  };

  handleViewMedicalRecords = () => {
    this.props.navigate('/medical-records');
  };

  render() {
    const { patientName } = this.state;
    return (
      <div className="patient-dashboard-bg">
        <main className="patient-main">
          <div className="welcome-section">
            <h1 className="welcome-title">Welcome back, <span className="highlight">{patientName}</span></h1>
            <p className="welcome-subtitle">Your health journey starts here</p>
          </div>

          <div className="stats-section">
            <h2 className="section-title">📊 Your Health Overview</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <span className="stat-icon">👨‍⚕</span>
                </div>
                <div className="stat-content">
                  <span className="stat-number">5</span>
                  <span className="stat-label">My Doctors</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <span className="stat-icon">📅</span>
                </div>
                <div className="stat-content">
                  <span className="stat-number">3</span>
                  <span className="stat-label">Upcoming Appointments</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <span className="stat-icon">📋</span>
                </div>
                <div className="stat-content">
                  <span className="stat-number">12</span>
                  <span className="stat-label">Medical Records</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <span className="stat-icon">💊</span>
                </div>
                <div className="stat-content">
                  <span className="stat-number">4</span>
                  <span className="stat-label">Active Prescriptions</span>
                </div>
              </div>
            </div>
          </div>

          <div className="actions-section">
            <h2 className="section-title">⚡ Quick Actions</h2>
            <div className="actions-grid">
              <div className="action-card" onClick={this.handleBookAppointment}>
                <div className="action-icon">📅</div>
                <h3>Book Appointment</h3>
                <p>Schedule a visit with your doctor</p>
              </div>
              <div className="action-card" onClick={this.handleViewAppointments}>
                <div className="action-icon">👁️</div>
                <h3>View Appointments</h3>
                <p>Check your upcoming visits</p>
              </div>
              <div className="action-card" onClick={this.handleViewMedicalRecords}>
                <div className="action-icon">📋</div>
                <h3>Medical Records</h3>
                <p>Access your health history</p>
              </div>
            </div>
          </div>

          <div className="health-section">
            <h2 className="section-title">❤️ Health Summary</h2>
            <div className="health-summary-card">
              <div className="summary-header">
                <span className="summary-icon">🏥</span>
                <h3>Your Health Status</h3>
              </div>
              <div className="summary-details">
                <div className="summary-item">
                  <span className="summary-label">Last Checkup</span>
                  <span className="summary-value">15 days ago</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Next Appointment</span>
                  <span className="summary-value">In 3 days</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Health Status</span>
                  <span className="summary-value good">Good</span>
                </div>
              </div>
            </div>
          </div>

          <div className="tips-section">
            <h2 className="section-title">💡 Daily Health Tips</h2>
            <div className="tips-grid">
              <div className="tip-card">
                <div className="tip-icon">💧</div>
                <h4>Hydration</h4>
                <p>Drink at least 8 glasses of water daily</p>
              </div>
              <div className="tip-card">
                <div className="tip-icon">🥗</div>
                <h4>Nutrition</h4>
                <p>Eat a balanced diet rich in fruits and vegetables</p>
              </div>
              <div className="tip-card">
                <div className="tip-icon">🏃‍♂️</div>
                <h4>Exercise</h4>
                <p>Exercise for at least 30 minutes a day</p>
              </div>
              <div className="tip-card">
                <div className="tip-icon">😴</div>
                <h4>Sleep</h4>
                <p>Get 7-8 hours of quality sleep</p>
              </div>
              <div className="tip-card">
                <div className="tip-icon">🧘‍♀️</div>
                <h4>Mindfulness</h4>
                <p>Practice stress management techniques</p>
              </div>
            </div>
          </div>

          <div className="reminders-section">
            <h2 className="section-title">⏰ Important Reminders</h2>
            <div className="reminders-grid">
              <div className="reminder-card">
                <div className="reminder-icon">💊</div>
                <div className="reminder-content">
                  <h4>Prescription Refill</h4>
                  <p>Blood pressure medication needs renewal</p>
                </div>
              </div>
              <div className="reminder-card">
                <div className="reminder-icon">🏥</div>
                <div className="reminder-content">
                  <h4>Annual Checkup</h4>
                  <p>Physical examination scheduled</p>
                </div>
              </div>
              <div className="reminder-card">
                <div className="reminder-icon">🦷</div>
                <div className="reminder-content">
                  <h4>Dental Cleaning</h4>
                  <p>Routine dental appointment</p>
                </div>
              </div>
            </div>
          </div>

          <div className="facilities-section">
            <h2 className="section-title">🏥 Our Facilities</h2>
            <div className="facilities-grid">
              <div className="facility-card">
                <div className="facility-icon">🏥</div>
                <h4>Emergency Room</h4>
                <p>24/7 emergency care</p>
              </div>
              <div className="facility-card">
                <div className="facility-icon">🧪</div>
                <h4>Laboratory</h4>
                <p>Advanced diagnostics</p>
              </div>
              <div className="facility-card">
                <div className="facility-icon">🩺</div>
                <h4>Cardiology</h4>
                <p>Heart care specialists</p>
              </div>
              <div className="facility-card">
                <div className="facility-icon">🦴</div>
                <h4>Orthopedics</h4>
                <p>Bone and joint care</p>
              </div>
              <div className="facility-card">
                <div className="facility-icon">👶</div>
                <h4>Maternity</h4>
                <p>Mother and child care</p>
              </div>
              <div className="facility-card">
                <div className="facility-icon">🧠</div>
                <h4>Neurology</h4>
                <p>Brain and nerve care</p>
              </div>
            </div>
          </div>

          <div className="education-section">
            <h2 className="section-title">📚 Health Education</h2>
            <div className="education-cards">
              <div className="education-card">
                <h3>🍎 Nutrition Guide</h3>
                <p>A balanced diet includes:</p>
                <ul>
                  <li>5+ servings of fruits & vegetables daily</li>
                  <li>Whole grains for essential fiber</li>
                  <li>Lean proteins from fish and poultry</li>
                  <li>Healthy fats from nuts and olive oil</li>
                </ul>
              </div>
              <div className="education-card">
                <h3>🏃‍♂️ Exercise Benefits</h3>
                <p>Regular activity helps:</p>
                <ul>
                  <li>Strengthen heart & cardiovascular system</li>
                  <li>Maintain healthy weight</li>
                  <li>Improve mental health & reduce stress</li>
                  <li>Build strong bones & muscles</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="news-section">
            <h2 className="section-title">📰 Health News & Updates</h2>
            <div className="news-grid">
              <div className="news-card">
                <h4>🏥 New COVID-19 Vaccine Available</h4>
                <p>Updated booster shots now available at all our clinics. Schedule your appointment today!</p>
                <span className="news-date">Nov 25, 2025</span>
              </div>
              <div className="news-card">
                <h4>💊 Free Health Screening Camp</h4>
                <p>Join our free health screening camp this weekend. Blood pressure, diabetes, and cholesterol checks.</p>
                <span className="news-date">Nov 28, 2025</span>
              </div>
              <div className="news-card">
                <h4>🏃‍♂️ Wellness Workshop</h4>
                <p>Learn about healthy eating and exercise. Free workshop with nutrition experts.</p>
                <span className="news-date">Dec 1, 2025</span>
              </div>
            </div>
          </div>

          <div className="testimonials-section">
            <h2 className="section-title">💬 What Our Patients Say</h2>
            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div className="testimonial-quote">"Excellent care and friendly staff. Highly recommend!"</div>
                <div className="testimonial-author">- Sarah Johnson</div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-quote">"The doctors are knowledgeable and facilities are top-notch."</div>
                <div className="testimonial-author">- Michael Chen</div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-quote">"Quick appointments and great follow-up care."</div>
                <div className="testimonial-author">- Emily Rodriguez</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }
}

export default withNavigation(PatientDashboard);
