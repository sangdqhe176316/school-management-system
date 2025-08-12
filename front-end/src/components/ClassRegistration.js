import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ClassRegistration = () => {
  const [registrations, setRegistrations] = useState([]);
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    class_id: '',
    student_id: ''
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    fetchRegistrations();
    fetchClasses();
    fetchStudents();
  }, []);

  const fetchRegistrations = async () => {
    try {
      // This would need to be adjusted based on your API structure
      // For now, we'll show a message that registrations need to be fetched differently
      setRegistrations([]);
    } catch (error) {
      setMessage('Error fetching registrations: ' + error.message);
      setMessageType('danger');
    }
  };

  const fetchClasses = async () => {
    try {
      const response = await axios.get('/api/classes/all');
      setClasses(response.data.data);
    } catch (error) {
      setMessage('Error fetching classes: ' + error.message);
      setMessageType('danger');
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await axios.get('/api/students');
      setStudents(response.data.data);
    } catch (error) {
      setMessage('Error fetching students: ' + error.message);
      setMessageType('danger');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`/api/registrations/${formData.class_id}/register`, {
        student_id: formData.student_id
      });
      setMessage('Student registered successfully!');
      setMessageType('success');
      setFormData({ class_id: '', student_id: '' });
      fetchRegistrations();
    } catch (error) {
      setMessage('Error registering student: ' + (error.response?.data?.message || error.message));
      setMessageType('danger');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      <h2>Class Registration Management</h2>
      
      {message && (
        <div className={`alert alert-${messageType}`}>
          {message}
        </div>
      )}

      <div className="card">
        <h3>Register Student for Class</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="class_id">Select Class:</label>
            <select
              id="class_id"
              name="class_id"
              className="form-control"
              value={formData.class_id}
              onChange={handleChange}
              required
            >
              <option value="">Select a class</option>
              {classes.map(cls => (
                <option key={cls._id} value={cls._id}>
                  {cls.name} - {cls.subject} ({cls.day_of_week}, {cls.time_slot})
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="student_id">Select Student:</label>
            <select
              id="student_id"
              name="student_id"
              className="form-control"
              value={formData.student_id}
              onChange={handleChange}
              required
            >
              <option value="">Select a student</option>
              {students.map(student => (
                <option key={student._id} value={student._id}>
                  {student.name} - {student.current_grade} (Parent: {student.parent_id?.name || 'N/A'})
                </option>
              ))}
            </select>
          </div>
          
          <button type="submit" className="btn btn-primary">Register Student</button>
        </form>
      </div>

      <div className="card">
        <h3>Registration Information</h3>
        <p>Note: Registration data will be displayed here once the backend integration is complete.</p>
        <p>You can currently:</p>
        <ul>
          <li>Create new class registrations using the form above</li>
          <li>View all available classes and students</li>
          <li>The system will automatically check for schedule conflicts</li>
        </ul>
      </div>

      <div className="card">
        <h3>Available Classes</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Class Name</th>
              <th>Subject</th>
              <th>Day</th>
              <th>Time</th>
              <th>Teacher</th>
              <th>Max Students</th>
            </tr>
          </thead>
          <tbody>
            {classes.map(cls => (
              <tr key={cls._id}>
                <td>{cls.name}</td>
                <td>{cls.subject}</td>
                <td>{cls.day_of_week.charAt(0).toUpperCase() + cls.day_of_week.slice(1)}</td>
                <td>{cls.time_slot}</td>
                <td>{cls.teacher_name}</td>
                <td>{cls.max_students}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Available Students</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Grade</th>
              <th>Parent</th>
              <th>Gender</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.current_grade}</td>
                <td>{student.parent_id?.name || 'N/A'}</td>
                <td>{student.gender}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClassRegistration; 