import React, { Component } from 'react';
import { Apicall, getSession, setSession } from './api';
import AdminDashboard from './AdminDashboard';
import MenuBar from './MenuBar';
import './Dashboard.css';
import './MenuBar.css';

class AdminDashboardPage extends Component {
  constructor(props) {
    super(props);
    this.state = { fullname: '', activecomponents: <AdminDashboard /> };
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
      "5": <AdminDashboard />,
      "6": <AdminDashboard />, // Doctor Dashboard
      "7": <AdminDashboard />, // Add Doctor
    };
    this.setState({ activecomponents: components[mid] || <AdminDashboard /> });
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
            <h3>Admin Tools</h3>
            <div className='service-item'>
              <img src='admin.jpg' alt='Admin' />
              <p>System Management</p>
            </div>
            <div className='service-item'>
              <img src='doctor.jpg' alt='Doctor' />
              <p>Doctor Management</p>
            </div>
            <div className='service-item'>
              <img src='patient.jpg' alt='Patient' />
              <p>Patient Records</p>
            </div>
            <div className='service-item'>
              <img src='report.png' alt='Reports' />
              <p>Analytics & Reports</p>
            </div>
            <h3>Quick Stats</h3>
            <p>Total Users: 500+</p>
            <p>Active Doctors: 25</p>
            <p>Today's Appointments: 48</p>
            <h3>System Health</h3>
            <p>Server Status: Online</p>
            <p>Database: Healthy</p>
          </div>
        </div>
        <div className='outlet'>{activecomponents}</div>
      </div>
    );
  }
}

export default AdminDashboardPage;
