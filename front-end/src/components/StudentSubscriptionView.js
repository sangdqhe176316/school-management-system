import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StudentSubscriptionView = ({ studentId }) => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    if (studentId) {
      fetchStudentSubscriptions();
    }
  }, [studentId]);

  const fetchStudentSubscriptions = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/students/${studentId}/subscriptions`);
      setSubscriptions(response.data.data);
    } catch (error) {
      setMessage('Error fetching subscriptions: ' + (error.response?.data?.message || error.message));
      setMessageType('danger');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      active: 'success',
      expired: 'warning',
      completed: 'info',
      cancelled: 'danger'
    };
    return <span className={`badge bg-${statusColors[status] || 'secondary'}`}>{status}</span>;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  const formatCurrency = (amount) => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  if (!studentId) {
    return <div className="alert alert-info">Please select a student to view subscriptions.</div>;
  }

  return (
    <div>
      <h3>Thông Tin Gói Học Của Học Sinh</h3>
      
      {message && (
        <div className={`alert alert-${messageType} alert-dismissible fade show`}>
          {message}
          <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
        </div>
      )}

      {loading ? (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : subscriptions.length === 0 ? (
        <div className="alert alert-info">
          Học sinh này chưa có gói học nào.
        </div>
      ) : (
        <div className="row">
          {subscriptions.map(subscription => (
            <div key={subscription._id} className="col-md-6 mb-3">
              <div className="card h-100">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">{subscription.package_name}</h5>
                  {getStatusBadge(subscription.status)}
                </div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-6">
                      <strong>Loại gói:</strong><br/>
                      <span className={`badge bg-${
                        subscription.package_type === 'vip' ? 'danger' :
                        subscription.package_type === 'premium' ? 'warning' :
                        subscription.package_type === 'basic' ? 'primary' : 'secondary'
                      }`}>
                        {subscription.package_type}
                      </span>
                    </div>
                    <div className="col-6">
                      <strong>Giá:</strong><br/>
                      {formatCurrency(subscription.price)}
                    </div>
                  </div>
                  
                  <hr/>
                  
                  <div className="row">
                    <div className="col-6">
                      <strong>Ngày bắt đầu:</strong><br/>
                      {formatDate(subscription.start_date)}
                    </div>
                    <div className="col-6">
                      <strong>Ngày kết thúc:</strong><br/>
                      {formatDate(subscription.end_date)}
                    </div>
                  </div>
                  
                  <hr/>
                  
                  <div className="mb-3">
                    <strong>Tiến độ sử dụng:</strong>
                    <div className="progress mt-2" style={{height: '25px'}}>
                      <div 
                        className="progress-bar" 
                        style={{
                          width: `${subscription.usage_percentage}%`,
                          backgroundColor: subscription.usage_percentage > 80 ? '#dc3545' : 
                                         subscription.usage_percentage > 60 ? '#ffc107' : '#28a745'
                        }}
                      >
                        {subscription.usage_percentage}%
                      </div>
                    </div>
                    <div className="text-center mt-1">
                      <small>
                        Đã dùng: {subscription.used_sessions} / {subscription.total_sessions} buổi
                        <br/>
                        Còn lại: {subscription.remaining_sessions} buổi
                      </small>
                    </div>
                  </div>
                  
                  {subscription.description && (
                    <>
                      <hr/>
                      <div>
                        <strong>Mô tả:</strong><br/>
                        <small className="text-muted">{subscription.description}</small>
                      </div>
                    </>
                  )}
                  
                  {subscription.notes && (
                    <>
                      <hr/>
                      <div>
                        <strong>Ghi chú:</strong><br/>
                        <small className="text-muted">{subscription.notes}</small>
                      </div>
                    </>
                  )}
                </div>
                <div className="card-footer">
                  <small className="text-muted">
                    Tạo ngày: {formatDate(subscription.createdAt)}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentSubscriptionView; 