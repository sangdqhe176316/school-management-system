import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SessionUsageTracker = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [filters, setFilters] = useState({
    status: 'active',
    student_name: ''
  });

  useEffect(() => {
    fetchActiveSubscriptions();
  }, [filters]);

  const fetchActiveSubscriptions = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        status: filters.status,
        student_name: filters.student_name
      });
      
      const response = await axios.get(`/api/subscriptions?${params}`);
      setSubscriptions(response.data.data);
    } catch (error) {
      setMessage('Error fetching subscriptions: ' + (error.response?.data?.message || error.message));
      setMessageType('danger');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const markSessionAsUsed = async (subscriptionId) => {
    try {
      setLoading(true);
      await axios.patch(`/api/subscriptions/${subscriptionId}/use`);
      setMessage('Buổi học đã được đánh dấu sử dụng thành công!');
      setMessageType('success');
      fetchActiveSubscriptions();
    } catch (error) {
      setMessage('Lỗi khi đánh dấu buổi học: ' + (error.response?.data?.message || error.message));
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

  const getUsageColor = (percentage) => {
    if (percentage > 80) return '#dc3545';
    if (percentage > 60) return '#ffc107';
    return '#28a745';
  };

  return (
    <div>
      <h2>Theo Dõi Sử Dụng Buổi Học</h2>
      
      {message && (
        <div className={`alert alert-${messageType} alert-dismissible fade show`}>
          {message}
          <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
        </div>
      )}

      {/* Filters */}
      <div className="card mb-4">
        <div className="card-header">
          <h3>Bộ Lọc</h3>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-6">
              <label htmlFor="status" className="form-label">Trạng Thái:</label>
              <select
                id="status"
                name="status"
                className="form-control"
                value={filters.status}
                onChange={handleFilterChange}
              >
                <option value="active">Đang hoạt động</option>
                <option value="expired">Hết hạn</option>
                <option value="completed">Hoàn thành</option>
                <option value="cancelled">Đã hủy</option>
              </select>
            </div>
            <div className="col-md-6">
              <label htmlFor="student_name" className="form-label">Tên Học Sinh:</label>
              <input
                type="text"
                id="student_name"
                name="student_name"
                className="form-control"
                value={filters.student_name}
                onChange={handleFilterChange}
                placeholder="Tìm theo tên..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Subscriptions List */}
      <div className="card">
        <div className="card-header">
          <h3>Danh Sách Gói Học</h3>
        </div>
        <div className="card-body">
          {loading ? (
            <div className="text-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : subscriptions.length === 0 ? (
            <div className="alert alert-info">
              Không có gói học nào phù hợp với bộ lọc.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Học Sinh</th>
                    <th>Gói Học</th>
                    <th>Thời Hạn</th>
                    <th>Tiến Độ Sử Dụng</th>
                    <th>Trạng Thái</th>
                    <th>Thao Tác</th>
                  </tr>
                </thead>
                <tbody>
                  {subscriptions.map(subscription => (
                    <tr key={subscription._id}>
                      <td>
                        <strong>{subscription.student_id?.name}</strong><br/>
                        <small className="text-muted">{subscription.student_id?.current_grade}</small>
                      </td>
                      <td>
                        <strong>{subscription.package_name}</strong><br/>
                        <small className="text-muted">{subscription.package_type}</small>
                      </td>
                      <td>
                        <div>Bắt đầu: {formatDate(subscription.start_date)}</div>
                        <div>Kết thúc: {formatDate(subscription.end_date)}</div>
                        <small className="text-muted">
                          Còn {subscription.days_remaining} ngày
                        </small>
                      </td>
                      <td>
                        <div className="progress mb-2" style={{height: '20px'}}>
                          <div 
                            className="progress-bar" 
                            style={{
                              width: `${subscription.usage_percentage}%`,
                              backgroundColor: getUsageColor(subscription.usage_percentage)
                            }}
                          >
                            {subscription.usage_percentage}%
                          </div>
                        </div>
                        <div className="text-center">
                          <small>
                            {subscription.used_sessions}/{subscription.total_sessions} buổi
                            <br/>
                            <strong>Còn lại: {subscription.remaining_sessions} buổi</strong>
                          </small>
                        </div>
                      </td>
                      <td>{getStatusBadge(subscription.status)}</td>
                      <td>
                        {subscription.status === 'active' && subscription.remaining_sessions > 0 ? (
                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => markSessionAsUsed(subscription._id)}
                            disabled={loading}
                          >
                            ✓ Đánh Dấu Đã Học
                          </button>
                        ) : (
                          <span className="text-muted">
                            {subscription.status === 'completed' ? 'Đã hoàn thành' : 
                             subscription.status === 'expired' ? 'Đã hết hạn' : 'Không thể sử dụng'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Usage Summary */}
      {subscriptions.length > 0 && (
        <div className="card mt-4">
          <div className="card-header">
            <h3>Tóm Tắt Sử Dụng</h3>
          </div>
          <div className="card-body">
            <div className="row">
              <div className="col-md-3">
                <div className="text-center">
                  <h4 className="text-primary">{subscriptions.length}</h4>
                  <p className="text-muted">Tổng gói học</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="text-center">
                  <h4 className="text-success">
                    {subscriptions.filter(s => s.status === 'active' && s.remaining_sessions > 0).length}
                  </h4>
                  <p className="text-muted">Có thể sử dụng</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="text-center">
                  <h4 className="text-warning">
                    {subscriptions.filter(s => s.usage_percentage > 80).length}
                  </h4>
                  <p className="text-muted">Sắp hết buổi</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="text-center">
                  <h4 className="text-info">
                    {subscriptions.reduce((sum, s) => sum + s.remaining_sessions, 0)}
                  </h4>
                  <p className="text-muted">Tổng buổi còn lại</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SessionUsageTracker; 