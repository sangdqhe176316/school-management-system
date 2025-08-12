import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import ParentForm from './components/ParentForm';
import StudentForm from './components/StudentForm';
import ClassSchedule from './components/ClassSchedule';
import ClassRegistration from './components/ClassRegistration';
import SubscriptionManagement from './components/SubscriptionManagement';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="container">
            <Link to="/" className="navbar-brand">School Management System</Link>
            <ul className="navbar-nav">
              <li><Link to="/parents">Parents</Link></li>
              <li><Link to="/students">Students</Link></li>
              <li><Link to="/classes">Classes</Link></li>
              <li><Link to="/registrations">Registrations</Link></li>
              <li><Link to="/subscriptions">Subscriptions</Link></li>
            </ul>
          </div>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/parents" element={<ParentForm />} />
            <Route path="/students" element={<StudentForm />} />
            <Route path="/classes" element={<ClassSchedule />} />
            <Route path="/registrations" element={<ClassRegistration />} />
            <Route path="/subscriptions" element={<SubscriptionManagement />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

function Home() {
  return (
    <div className="card">
      <h1>Welcome to School Management System</h1>
      <p>Quản lý thông tin Học sinh – Phụ huynh và Lớp học</p>
      
      <div style={{ marginTop: '30px' }}>
        <h3>Quick Actions:</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
          <Link to="/parents" className="btn btn-primary" style={{ textDecoration: 'none', textAlign: 'center' }}>
            Manage Parents
          </Link>
          <Link to="/students" className="btn btn-success" style={{ textDecoration: 'none', textAlign: 'center' }}>
            Manage Students
          </Link>
          <Link to="/classes" className="btn btn-primary" style={{ textDecoration: 'none', textAlign: 'center' }}>
            View Class Schedule
          </Link>
          <Link to="/registrations" className="btn btn-success" style={{ textDecoration: 'none', textAlign: 'center' }}>
            Class Registrations
          </Link>
          <Link to="/subscriptions" className="btn btn-primary" style={{ textDecoration: 'none', textAlign: 'center' }}>
            Subscription Management
          </Link>
        </div>
      </div>
    </div>
  );
}

export default App; 