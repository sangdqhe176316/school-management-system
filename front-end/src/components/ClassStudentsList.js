import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ClassStudentsList = ({ classId, onClose }) => {
  const [classInfo, setClassInfo] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    console.log('ClassStudentsList useEffect triggered with classId:', classId);
    if (classId) {
      fetchClassStudents();
    }
  }, [classId]);

  const fetchClassStudents = async () => {
    try {
      setLoading(true);
      setMessage(''); // Clear any previous messages
      console.log('Fetching students for class:', classId);
      const response = await axios.get(`/api/classes/${classId}/students`);
      console.log('Response:', response.data);
      setClassInfo(response.data.class);
      setStudents(response.data.data);
    } catch (error) {
      console.error('Error fetching class students:', error);
      let errorMessage = 'Error fetching class students: ';
      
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
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      active: 'success',
      inactive: 'secondary',
      pending: 'warning',
      cancelled: 'danger'
    };
    return <span className={`badge bg-${statusColors[status] || 'secondary'}`}>{status}</span>;
  };

  if (!classId) {
    return null;
  }

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              Danh Sách Học Sinh
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          
          <div className="modal-body">
            {message && (
              <div className={`alert alert-${messageType} alert-dismissible fade show`}>
                {message}
                <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
              </div>
            )}

            {/* Class Information */}
            {classInfo && (
              <div className="card mb-4">
                <div className="card-header">
                  <h6 className="mb-0">Thông Tin Lớp</h6>
                </div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-6">
                      <p><strong>Tên lớp:</strong> {classInfo.name}</p>
                      <p><strong>Môn học:</strong> {classInfo.subject}</p>
                      <p><strong>Thời gian:</strong> {classInfo.time_slot}</p>
                    </div>
                    <div className="col-md-6">
                      <p><strong>Ngày học:</strong> {classInfo.day_of_week}</p>
                      <p><strong>Giáo viên:</strong> {classInfo.teacher_name}</p>
                      <p><strong>Sĩ số:</strong> {classInfo.current_students}/{classInfo.max_students}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Students List */}
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Danh Sách Học Sinh ({students.length})</h6>
                {classInfo && (
                  <span className={`badge bg-${classInfo.current_students >= classInfo.max_students ? 'danger' : 'success'}`}>
                    {classInfo.current_students >= classInfo.max_students ? 'Đã đầy' : 'Còn chỗ'}
                  </span>
                )}
              </div>
              <div className="card-body">
                {loading ? (
                  <div className="text-center">
                    <div className="spinner-border" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : !classInfo ? (
                  <div className="alert alert-danger">
                    Không thể tải thông tin lớp. Vui lòng thử lại.
                  </div>
                ) : students.length === 0 ? (
                  <div className="alert alert-info">
                    Lớp này chưa có học sinh nào đăng ký.
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-striped">
                      <thead>
                        <tr>
                          <th>STT</th>
                          <th>Học Sinh</th>
                          <th>Lớp</th>
                          <th>Phụ Huynh</th>
                          <th>Ngày Đăng Ký</th>
                          <th>Trạng Thái</th>
                        </tr>
                      </thead>
                      <tbody>
                        {students.map((item, index) => (
                          <tr key={item.registration_id}>
                            <td>{index + 1}</td>
                            <td>
                              <div>
                                <strong>{item.student?.name}</strong>
                                <br/>
                                <small className="text-muted">
                                  {item.student?.gender === 'male' ? 'Nam' : 'Nữ'}
                                </small>
                              </div>
                            </td>
                            <td>
                              <span className="badge bg-primary">
                                {item.student?.current_grade}
                              </span>
                            </td>
                            <td>
                              <div>
                                <strong>{item.parent?.name}</strong>
                                <br/>
                                <small className="text-muted">
                                  {item.parent?.email}
                                </small>
                              </div>
                            </td>
                            <td>
                              <small>{formatDate(item.registration_date)}</small>
                            </td>
                            <td>{getStatusBadge(item.status)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* Class Capacity Info */}
            {classInfo && (
              <div className="mt-3">
                <div className="d-flex justify-content-between align-items-center">
                  <span>Sĩ số hiện tại:</span>
                  <span className="fw-bold">{classInfo.current_students}/{classInfo.max_students}</span>
                </div>
                <div className="progress mt-2" style={{height: '20px'}}>
                  <div 
                    className={`progress-bar ${classInfo.current_students >= classInfo.max_students ? 'bg-danger' : 'bg-success'}`}
                    style={{
                      width: `${Math.min((classInfo.current_students / classInfo.max_students) * 100, 100)}%`
                    }}
                  >
                    {Math.round((classInfo.current_students / classInfo.max_students) * 100)}%
                  </div>
                </div>
                <small className="text-muted">
                  {classInfo.current_students >= classInfo.max_students 
                    ? 'Lớp đã đầy, không thể nhận thêm học sinh' 
                    : `Còn ${classInfo.max_students - classInfo.current_students} chỗ trống`}
                </small>
              </div>
            )}
          </div>
          
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassStudentsList; 