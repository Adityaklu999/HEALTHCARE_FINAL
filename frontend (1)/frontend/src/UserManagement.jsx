import React, { Component } from 'react';
import './AddDoctor.css';
import { Apicall } from './api';

class UserManagement extends Component {
  constructor() {
    super();
    this.state = {
      users: [],
      loading: false,
      error: null,
      success: false
    };
  }

  componentDidMount() {
    this.fetchUsers();
  }

  fetchUsers = () => {
    this.setState({ loading: true, error: null });
    Apicall("GET", "/healthuser/list", "", (res) => {
      this.setState({ loading: false });

      if (!res) {
        this.setState({
          error: "Server is not responding. Please check if the backend server is running."
        });
        return;
      }

      if (res.includes("500::")) {
        const [_, message] = res.split("::");
        this.setState({
          error: `Server Error: ${message || "Internal server error occurred. Please try again later."}`
        });
        return;
      }

      try {
        const data = JSON.parse(res);
        if (Array.isArray(data)) {
          this.setState({ users: data });
        } else {
          this.setState({
            error: "Invalid data format received from server. Please contact support."
          });
        }
      } catch (e) {
        console.error("Error processing users data:", e);
        this.setState({
          error: "Error processing server response. Please try again later."
        });
      }
    });
  };

  deleteUser = (email) => {
    if (window.confirm(`Are you sure you want to delete user: ${email}?`)) {
      Apicall("DELETE", `/healthuser/delete/${email}`, "", (res) => {
        try {
          const data = JSON.parse(res);
          if (data.status === "success" || (data.message && data.message.toLowerCase().includes("success"))) {
            alert("User deleted successfully.");
            this.fetchUsers();
          } else {
            this.setState({ error: data.message || "Failed to delete user." });
          }
        } catch (e) {
          if (res.toLowerCase().includes("success") || res.startsWith("200::")) {
            alert("User deleted successfully.");
            this.fetchUsers();
          } else {
            this.setState({ error: res || "Failed to delete user." });
          }
        }
      });
    }
  };

  getRoleName = (role) => {
    switch(role) {
      case 1: return "Admin";
      case 2: return "Doctor";
      case 3: return "Patient";
      default: return "Unknown";
    }
  };

  render() {
    const { users, loading, error } = this.state;

    return (
      <div className="DoctorContainer">
        <div className="add-doctor-header">
          <h2>User Management</h2>
          <button className="add-btn" onClick={this.fetchUsers}>
            🔄 Refresh
          </button>
        </div>

        <div className="content">
          {error && (
            <div className="error-message" style={{marginBottom: '20px'}}>
              {error}
              <button
                type="button"
                className="retry-button"
                onClick={() => this.setState({ error: null })}
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="doctors-list">
            <h3>All Users ({users.length})</h3>
            <table className="doctor-table">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.email}>
                    <td>{user.fullname}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`status-badge ${user.role === 1 ? 'available' : user.role === 2 ? 'not-available' : 'available'}`}>
                        {this.getRoleName(user.role)}
                      </span>
                    </td>
                    <td>
                      <button
                        className="event-btn delete"
                        onClick={() => this.deleteUser(user.email)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }
}

export default UserManagement;
