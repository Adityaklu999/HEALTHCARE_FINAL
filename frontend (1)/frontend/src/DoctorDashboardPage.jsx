import React, { Component } from 'react';
import { Apicall, getSession, setSession } from './api';
import DoctorDashboard from './DoctorDashboard';
import MenuBar from './MenuBar';
import './Dashboard.css';
import './MenuBar.css';

class DoctorDashboardPage extends Component {
  constructor(props) {
    super(props);
    this.state = { fullname: '', activecomponents: <DoctorDashboard /> };
    this.getnameResponse = this.getnameResponse.bind(this);
    this.loadcomponents = this.loadcomponents.bind(this);
  }

  componentDidMount() {
    let crs = getSession("crsid");
    if (crs === "") {
      this.logout();
    }
    let data = JSON.stringify({ crsid: crs });
    Apicall("POST", "/healthuser/getname", data, this.getnameResponse);
  }

  getnameResponse(res) {
    if (res) {
      this.setState({ fullname: res });
    }
  }

  loadcomponents(mid) {
    let components = {
      "6": <DoctorDashboard />,
    };
    this.setState({ activecomponents: components[mid] || <DoctorDashboard /> });
  }

  logout() {
    setSession("crsid", "", -1);
    window.location.replace("/");
  }

  render() {
    const { fullname, activecomponents } = this.state;
    return (
      <div className='dashboard'>
        <div className='header'>
          <img className='logo' src='logo.png'></img>
          <div className='logotext'><span>Health</span>Care</div>
          <img className='logouticon' onClick={() => this.logout()} src='Logout.jpg' alt=' ' />
          <label className='fullnametext'>{fullname}</label>
        </div>
        <div className='menu'>
          <MenuBar onMenuClick={this.loadcomponents} />
        </div>
        <div className='sidebar'>
          <div className='sidebar-content'>
            <h3>Doctor Tools</h3>
            <div className='service-item'>
              <img src='medical-checkup.png' alt='Checkup' />
              <p>Patient Examinations</p>
            </div>
            <div className='service-item'>
              <img src='medical-prescription.png' alt='Prescription' />
              <p>Prescription Management</p>
            </div>
            <div className='service-item'>
              <img src='report.png' alt='Reports' />
              <p>Lab Results</p>
            </div>
            <div className='service-item'>
              <img src='medicalappiontment.png' alt='Appointment' />
              <p>Appointment Scheduling</p>
            </div>
            <h3>Today's Schedule</h3>
            <p>9:00 AM - Patient A</p>
            <p>10:30 AM - Patient B</p>
            <p>2:00 PM - Patient C</p>
            <h3>Notifications</h3>
            <p>Urgent: Patient X needs attention</p>
            <p>Lab results ready for Patient Y</p>
          </div>
        </div>
        <div className='outlet'>{activecomponents}</div>
      </div>
    );
  }
}

export default DoctorDashboardPage;
