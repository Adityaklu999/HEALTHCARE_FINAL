import React, { Component } from 'react';
import { Apicall, getSession } from './api';

class MenuBar extends Component {
    constructor(){
        super();
        this.state={mitems:[]};
        this.loadmenus=this.loadmenus.bind(this);
    }
    componentDidMount()
    {
        let crs=getSession("crsid")
        let data=JSON.stringify({crsid:crs})
        Apicall("POST", "/menus/getmenusbyrole", data, this.loadmenus);
        //callApi("POST","http://localhost:8056/menus/getmenus","",this.loadmenus);
    }
    loadmenus(res)
    {
        let data=JSON.parse(res);
        this.setState({mitems:data});
    }
    render() {
        const {mitems}= this.state

        return (
            <div className='menubar'>
                <div className='menuheader'>
                <img src='menu.jpg' className='menuicon'></img>
                <label>menu</label>
                </div>
                <div className='menuitems'>
                    <ul>
                        {mitems.map((row)=>(
                            <li onClick={()=>this.props.onMenuClick(row.mid)}>{row.menu} <img src={row.micon} alt="" /></li>
                        ))}

                    </ul>

                </div>
                <div className='menu-sections'>
                    <div className='section-item'>
                        <h4>Quick Access</h4>
                        <p>Emergency Contact: 911</p>
                        <p>Health Tips: Stay hydrated</p>
                    </div>
                    <div className='section-item'>
                        <h4>Notifications</h4>
                        <p>Appointment reminder</p>
                        <p>Prescription refill</p>
                    </div>
                    <div className='section-item'>
                        <h4>Support</h4>
                        <p>Help Center</p>
                        <p>Contact Us</p>
                    </div>
                </div>
                
            </div>
        );
    }
}

export default MenuBar;
