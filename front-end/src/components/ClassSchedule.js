import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ClassStudentsList from './ClassStudentsList';

const ClassSchedule = () => {
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    day_of_week: 'monday',
    time_slot: '',
    teacher_name: '',
    max_students: 20
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedClassId, setSelectedClassId] = useState(null);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      setMessage('Loading classes...');
      setMessageType('info');
      
      const response = await axios.get('/api/classes/all');
      setClasses(response.data.data);
      setMessage('');
      setMessageType('');
    } catch (error) {
      console.error('Error fetching classes:', error);
      let errorMessage = 'Error fetching classes: ';
      
      if (error.response) {
        // Server responded with error status
        errorMessage += error.response.data?.message || `HTTP ${error.response.status}`;
      } else if (error.request) {
        // Request was made but no response received
        errorMessage += 'No response from server. Please check if the backend is running.';
      } else {
        // Something else happened
        errorMessage += error.message;
      }
      
      setMessage(errorMessage);
      setMessageType('danger');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/classes', formData);
      setMessage('Class created successfully!');
      setMessageType('success');
      setFormData({ name: '', subject: '', day_of_week: 'monday', time_slot: '', teacher_name: '', max_students: 20 });
      fetchClasses();
    } catch (error) {
      setMessage('Error creating class: ' + (error.response?.data?.message || error.message));
      setMessageType('danger');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleClassClick = (classId) => {
    setSelectedClassId(classId);
  };

  const closeStudentList = () => {
    setSelectedClassId(null);
  };

  const getClassesByDay = (day) => {
    return classes.filter(cls => cls.day_of_week === day);
  };

  const daysOfWeek = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  return (
    <div>
      <h2>Class Management</h2>
      
      {message && (
        <div className={`alert alert-${messageType}`}>
          {message}
        </div>
      )}

      <div className="card">
        <h3>Add New Class</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Class Name:</label>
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
            <label htmlFor="subject">Subject:</label>
            <input
              type="text"
              id="subject"
              name="subject"
              className="form-control"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="day_of_week">Day of Week:</label>
            <select
              id="day_of_week"
              name="day_of_week"
              className="form-control"
              value={formData.day_of_week}
              onChange={handleChange}
              required
            >
              {daysOfWeek.map(day => (
                <option key={day} value={day}>
                  {day.charAt(0).toUpperCase() + day.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="time_slot">Time Slot:</label>
            <input
              type="text"
              id="time_slot"
              name="time_slot"
              className="form-control"
              value={formData.time_slot}
              onChange={handleChange}
              placeholder="e.g., 9:00 AM - 10:30 AM"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="teacher_name">Teacher Name:</label>
            <input
              type="text"
              id="teacher_name"
              name="teacher_name"
              className="form-control"
              value={formData.teacher_name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="max_students">Maximum Students:</label>
            <input
              type="number"
              id="max_students"
              name="max_students"
              className="form-control"
              value={formData.max_students}
              onChange={handleChange}
              min="1"
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary">Add Class</button>
        </form>
      </div>

      <div className="card">
        <h3>Weekly Class Schedule</h3>
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="dayFilter">Filter by Day: </label>
          <select
            id="dayFilter"
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          >
            <option value="">All Days</option>
            {daysOfWeek.map(day => (
              <option key={day} value={day}>
                {day.charAt(0).toUpperCase() + day.slice(1)}
              </option>
            ))}
          </select>
        </div>
        
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Day</th>
                <th>Time</th>
                <th>Class Name</th>
                <th>Subject</th>
                <th>Teacher</th>
                <th>Max Students</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {classes
                .filter(cls => !selectedDay || cls.day_of_week === selectedDay)
                .sort((a, b) => {
                  const dayOrder = daysOfWeek.indexOf(a.day_of_week) - daysOfWeek.indexOf(b.day_of_week);
                  if (dayOrder !== 0) return dayOrder;
                  return a.time_slot.localeCompare(b.time_slot);
                })
                .map(cls => (
                  <tr 
                    key={cls._id} 
                    className="cursor-pointer"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleClassClick(cls._id)}
                  >
                    <td>{cls.day_of_week.charAt(0).toUpperCase() + cls.day_of_week.slice(1)}</td>
                    <td>{cls.time_slot}</td>
                    <td>
                      <strong>{cls.name}</strong>
                      <br/>
                      <small className="text-muted">Click để xem danh sách học sinh</small>
                    </td>
                    <td>{cls.subject}</td>
                    <td>{cls.teacher_name}</td>
                    <td>{cls.max_students}</td>
                    <td>
                      <button 
                        className="btn btn-sm btn-info"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClassClick(cls._id);
                        }}
                      >
                        👥 Xem Học Sinh
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for showing class students */}
      {selectedClassId && (
        <ClassStudentsList 
          classId={selectedClassId} 
          onClose={closeStudentList} 
        />
      )}
    </div>
  );
};

export default ClassSchedule; 