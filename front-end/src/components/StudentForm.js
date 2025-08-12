import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StudentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    gender: 'male',
    current_grade: '',
    parent_id: ''
  });
  const [students, setStudents] = useState([]);
  const [parents, setParents] = useState([]);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    fetchStudents();
    fetchParents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get('/api/students');
      setStudents(response.data.data);
    } catch (error) {
      setMessage('Error fetching students: ' + error.message);
      setMessageType('danger');
    }
  };

  const fetchParents = async () => {
    try {
      const response = await axios.get('/api/parents');
      setParents(response.data.data);
    } catch (error) {
      setMessage('Error fetching parents: ' + error.message);
      setMessageType('danger');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/students', formData);
      setMessage('Student created successfully!');
      setMessageType('success');
      setFormData({ name: '', dob: '', gender: 'male', current_grade: '', parent_id: '' });
      fetchStudents();
    } catch (error) {
      setMessage('Error creating student: ' + (error.response?.data?.message || error.message));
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
      <h2>Student Management</h2>
      
      {message && (
        <div className={`alert alert-${messageType}`}>
          {message}
        </div>
      )}

      <div className="card">
        <h3>Add New Student</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="dob">Date of Birth:</label>
            <input
              type="date"
              id="dob"
              name="dob"
              className="form-control"
              value={formData.dob}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="gender">Gender:</label>
            <select
              id="gender"
              name="gender"
              className="form-control"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="current_grade">Current Grade:</label>
            <input
              type="text"
              id="current_grade"
              name="current_grade"
              className="form-control"
              value={formData.current_grade}
              onChange={handleChange}
              placeholder="e.g., Grade 5, Class 3A"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="parent_id">Parent:</label>
            <select
              id="parent_id"
              name="parent_id"
              className="form-control"
              value={formData.parent_id}
              onChange={handleChange}
              required
            >
              <option value="">Select a parent</option>
              {parents.map(parent => (
                <option key={parent._id} value={parent._id}>
                  {parent.name} - {parent.phone}
                </option>
              ))}
            </select>
          </div>
          
          <button type="submit" className="btn btn-primary">Add Student</button>
        </form>
      </div>

      <div className="card">
        <h3>All Students</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Date of Birth</th>
              <th>Gender</th>
              <th>Grade</th>
              <th>Parent</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{new Date(student.dob).toLocaleDateString()}</td>
                <td>{student.gender}</td>
                <td>{student.current_grade}</td>
                <td>{student.parent_id?.name || 'N/A'}</td>
                <td>{new Date(student.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentForm; 