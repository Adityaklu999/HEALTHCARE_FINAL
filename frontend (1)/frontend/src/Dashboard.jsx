import React, { Component } from 'react';
import { Apicall, getSession, setSession } from './api';
import MyAppointments from './MyAppointments'
import BookAppointment from './BookAppointment'
import MedicalRecords from './MedicalRecords';
import PatientDashboard from './PatientDashboard';
import AdminDashboard from './AdminDashboard';
import AddDoctor from './AddDoctor';
import MenuBar from './MenuBar';
import DoctorDashboard from './DoctorDashboard';
import './Dashboard.css';
import './MenuBar.css';

class Dashboard extends Component {
  constructor(props)
    {
        super(props);
        this.state={fullname:'',activecomponents:''};
        this.getnameResponse=this.getnameResponse.bind(this);  
        this.loadcomponents=this.loadcomponents.bind(this); 
    }
    componentDidMount() 
    {

        let crs=getSession("crsid");
        if(crs==="")
        {
            this.logout();

        }
        let data=JSON.stringify({crsid:crs})
        Apicall("POST","/healthuser/getname",data,this.getnameResponse);

    }
    getnameResponse(res)
    {
        if(res){
            this.setState({ fullname: res});
        }
    }
  loadcomponents(mid)
    {
        let components={
            "1":<PatientDashboard/>,
            "2":<BookAppointment/>,
            "3":<MyAppointments/>,
            "4":<MedicalRecords/>,
            "5":<AdminDashboard/>,
            "6":<DoctorDashboard/>,
            "7":<AddDoctor/>
        };
        this.setState({activecomponents:components[mid]});

    }
    logout()
    {
        setSession("crsid","",-1);
        window.location.replace("/");
    }
    
  render() {
    const{fullname,activecomponents}=this.state;
    return (
            <div className='dashboard'>
                <div className='header'>
                    <img className='logo' src='logo.png'></img>
                    <div className='logotext'><span>Health</span>Care</div>
                    <img className='logouticon'  onClick={()=>this.logout()} src='Logout.jpg'alt=' ' />
                    <label className='fullnametext' >{fullname}</label>
                </div>
                <div className='menu'>
                    <MenuBar onMenuClick={this.loadcomponents}/>
                </div>
                <div className='sidebar'>
                    <div className='sidebar-content'>
                        <h3>Hospital Services</h3>
                        <div className='service-item'>
                            <img src='medical-checkup.png' alt='Checkup' />
                            <p>Comprehensive Health Checkups</p>
                        </div>
                        <div className='service-item'>
                            <img src='online-consult.png' alt='Consult' />
                            <p>24/7 Online Consultations</p>
                        </div>
                        <div className='service-item'>
                            <img src='medical-prescription.png' alt='Prescription' />
                            <p>Digital Prescription Services</p>
                        </div>
                        <div className='service-item'>
                            <img src='report.png' alt='Reports' />
                            <p>Instant Lab Reports</p>
                        </div>
                        <h3>Emergency Contacts</h3>
                        <p>Emergency: 911</p>
                        <p>Ambulance: 108</p>
                        <p>Hospital: +1-800-123-4567</p>
                        <h3>Health News</h3>
                        <p>Latest updates on COVID-19 vaccines</p>
                        <p>New treatment options available</p>
                    </div>
                </div>
                <div className='outlet'>{activecomponents}</div>
            </div>
    );
  }
}

export default Dashboard;
