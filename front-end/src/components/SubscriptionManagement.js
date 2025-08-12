import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SubscriptionManagement = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    student_id: '',
    package_name: '',
    package_type: 'basic',
    description: '',
    start_date: '',
    end_date: '',
    total_sessions: 10,
    price: '',
    notes: ''
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    package_type: '',
    payment_status: '',
    student_name: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

  useEffect(() => {
    fetchSubscriptions();
    fetchStudents();
    fetchStats();
  }, [filters, pagination.page, pagination.limit]);

  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        ...filters,
        page: pagination.page,
        limit: pagination.limit
      });
      
      const response = await axios.get(`/api/subscriptions?${params}`);
      setSubscriptions(response.data.data);
      setPagination(prev => ({
        ...prev,
        total: response.data.total,
        totalPages: response.data.totalPages
      }));
    } catch (error) {
      setMessage('Error fetching subscriptions: ' + (error.response?.data?.message || error.message));
      setMessageType('danger');
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await axios.get('/api/students');
      setStudents(response.data.data);
    } catch (error) {
      setMessage('Error fetching students: ' + (error.response?.data?.message || error.message));
      setMessageType('danger');
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/subscriptions/stats');
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await axios.post('/api/subscriptions', formData);
      setMessage('Subscription created successfully!');
      setMessageType('success');
      setFormData({
        student_id: '',
        package_name: '',
        package_type: 'basic',
        description: '',
        start_date: '',
        end_date: '',
        total_sessions: 10,
        price: '',
        notes: ''
      });
      fetchSubscriptions();
      fetchStats();
    } catch (error) {
      setMessage('Error creating subscription: ' + (error.response?.data?.message || error.message));
      setMessageType('danger');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const markSessionAsUsed = async (subscriptionId) => {
    try {
      await axios.patch(`/api/subscriptions/${subscriptionId}/use`);
      setMessage('Session marked as used successfully!');
      setMessageType('success');
      fetchSubscriptions();
      fetchStats();
    } catch (error) {
      setMessage('Error marking session as used: ' + (error.response?.data?.message || error.message));
      setMessageType('danger');
    }
  };

  const cancelSubscription = async (subscriptionId) => {
    const reason = prompt('Please provide a reason for cancellation:');
    if (!reason) return;
    
    try {
      await axios.patch(`/api/subscriptions/${subscriptionId}/cancel`, { reason });
      setMessage('Subscription cancelled successfully!');
      setMessageType('success');
      fetchSubscriptions();
      fetchStats();
    } catch (error) {
      setMessage('Error cancelling subscription: ' + (error.response?.data?.message || error.message));
      setMessageType('danger');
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

  const getPaymentStatusBadge = (status) => {
    const statusColors = {
      paid: 'success',
      pending: 'warning',
      overdue: 'danger'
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

  return (
    <div>
      <h2>Quản lý Gói Học (Subscription Management)</h2>
      
      {message && (
        <div className={`alert alert-${messageType} alert-dismissible fade show`}>
          {message}
          <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
        </div>
      )}

      {/* Statistics Dashboard */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <h5 className="card-title">Tổng Gói</h5>
              <h3>{stats.overview?.totalSubscriptions || 0}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h5 className="card-title">Đang Hoạt Động</h5>
              <h3>{stats.overview?.activeSubscriptions || 0}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <h5 className="card-title">Tổng Buổi Học</h5>
              <h3>{stats.overview?.totalSessions || 0}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-warning text-white">
            <div className="card-body">
              <h5 className="card-title">Tổng Doanh Thu</h5>
              <h3>{formatCurrency(stats.overview?.totalRevenue || 0)}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Create New Subscription Form */}
      <div className="card mb-4">
        <div className="card-header">
          <h3>Tạo Gói Học Mới</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group mb-3">
                  <label htmlFor="student_id">Chọn Học Sinh:</label>
                  <select
                    id="student_id"
                    name="student_id"
                    className="form-control"
                    value={formData.student_id}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Chọn học sinh</option>
                    {students.map(student => (
                      <option key={student._id} value={student._id}>
                        {student.name} - {student.current_grade}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group mb-3">
                  <label htmlFor="package_name">Tên Gói:</label>
                  <input
                    type="text"
                    id="package_name"
                    name="package_name"
                    className="form-control"
                    value={formData.package_name}
                    onChange={handleChange}
                    placeholder="VD: Gói Cơ Bản, Gói Premium"
                    required
                  />
                </div>
                
                <div className="form-group mb-3">
                  <label htmlFor="package_type">Loại Gói:</label>
                  <select
                    id="package_type"
                    name="package_type"
                    className="form-control"
                    value={formData.package_type}
                    onChange={handleChange}
                  >
                    <option value="basic">Cơ Bản</option>
                    <option value="premium">Premium</option>
                    <option value="vip">VIP</option>
                    <option value="custom">Tùy Chỉnh</option>
                  </select>
                </div>
                
                <div className="form-group mb-3">
                  <label htmlFor="description">Mô Tả:</label>
                  <textarea
                    id="description"
                    name="description"
                    className="form-control"
                    value={formData.description}
                    onChange={handleChange}
                    rows="2"
                    placeholder="Mô tả chi tiết về gói học"
                  />
                </div>
              </div>
              
              <div className="col-md-6">
                <div className="form-group mb-3">
                  <label htmlFor="start_date">Ngày Bắt Đầu:</label>
                  <input
                    type="date"
                    id="start_date"
                    name="start_date"
                    className="form-control"
                    value={formData.start_date}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group mb-3">
                  <label htmlFor="end_date">Ngày Kết Thúc:</label>
                  <input
                    type="date"
                    id="end_date"
                    name="end_date"
                    className="form-control"
                    value={formData.end_date}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group mb-3">
                  <label htmlFor="total_sessions">Tổng Số Buổi:</label>
                  <input
                    type="number"
                    id="total_sessions"
                    name="total_sessions"
                    className="form-control"
                    value={formData.total_sessions}
                    onChange={handleChange}
                    min="1"
                    required
                  />
                </div>
                
                <div className="form-group mb-3">
                  <label htmlFor="price">Giá (VND):</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    className="form-control"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    placeholder="0"
                  />
                </div>
                
                <div className="form-group mb-3">
                  <label htmlFor="notes">Ghi Chú:</label>
                  <textarea
                    id="notes"
                    name="notes"
                    className="form-control"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="2"
                    placeholder="Ghi chú bổ sung"
                  />
                </div>
              </div>
            </div>
            
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Đang tạo...' : 'Tạo Gói Học'}
            </button>
          </form>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-4">
        <div className="card-header">
          <h3>Bộ Lọc</h3>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-3">
              <label htmlFor="status" className="form-label">Trạng Thái:</label>
              <select
                id="status"
                name="status"
                className="form-control"
                value={filters.status}
                onChange={handleFilterChange}
              >
                <option value="">Tất cả</option>
                <option value="active">Đang hoạt động</option>
                <option value="expired">Hết hạn</option>
                <option value="completed">Hoàn thành</option>
                <option value="cancelled">Đã hủy</option>
              </select>
            </div>
            <div className="col-md-3">
              <label htmlFor="package_type" className="form-label">Loại Gói:</label>
              <select
                id="package_type"
                name="package_type"
                className="form-control"
                value={filters.package_type}
                onChange={handleFilterChange}
              >
                <option value="">Tất cả</option>
                <option value="basic">Cơ Bản</option>
                <option value="premium">Premium</option>
                <option value="vip">VIP</option>
                <option value="custom">Tùy Chỉnh</option>
              </select>
            </div>
            <div className="col-md-3">
              <label htmlFor="payment_status" className="form-label">Trạng Thái Thanh Toán:</label>
              <select
                id="payment_status"
                name="payment_status"
                className="form-control"
                value={filters.payment_status}
                onChange={handleFilterChange}
              >
                <option value="">Tất cả</option>
                <option value="paid">Đã thanh toán</option>
                <option value="pending">Chờ thanh toán</option>
                <option value="overdue">Quá hạn</option>
              </select>
            </div>
            <div className="col-md-3">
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
        <div className="card-header d-flex justify-content-between align-items-center">
          <h3>Danh Sách Gói Học</h3>
          <span className="badge bg-secondary">Tổng: {pagination.total}</span>
        </div>
        <div className="card-body">
          {loading ? (
            <div className="text-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Học Sinh</th>
                      <th>Gói Học</th>
                      <th>Loại</th>
                      <th>Thời Hạn</th>
                      <th>Buổi Học</th>
                      <th>Trạng Thái</th>
                      <th>Thanh Toán</th>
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
                          {subscription.description && (
                            <small className="text-muted">{subscription.description}</small>
                          )}
                        </td>
                        <td>
                          <span className={`badge bg-${
                            subscription.package_type === 'vip' ? 'danger' :
                            subscription.package_type === 'premium' ? 'warning' :
                            subscription.package_type === 'basic' ? 'primary' : 'secondary'
                          }`}>
                            {subscription.package_type}
                          </span>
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
                                backgroundColor: subscription.usage_percentage > 80 ? '#dc3545' : 
                                               subscription.usage_percentage > 60 ? '#ffc107' : '#28a745'
                              }}
                            >
                              {subscription.usage_percentage}%
                            </div>
                          </div>
                          <small>
                            {subscription.used_sessions}/{subscription.total_sessions} buổi
                          </small>
                        </td>
                        <td>{getStatusBadge(subscription.status)}</td>
                        <td>
                          {getPaymentStatusBadge(subscription.payment_status)}<br/>
                          {subscription.price && (
                            <small className="text-muted">{formatCurrency(subscription.price)}</small>
                          )}
                        </td>
                        <td>
                          <div className="btn-group-vertical" role="group">
                            {subscription.status === 'active' && subscription.remaining_sessions > 0 && (
                              <button
                                className="btn btn-sm btn-success mb-1"
                                onClick={() => markSessionAsUsed(subscription._id)}
                                title="Đánh dấu đã học 1 buổi"
                              >
                                ✓ Dùng Buổi
                              </button>
                            )}
                            {subscription.status === 'active' && (
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => cancelSubscription(subscription._id)}
                                title="Hủy gói học"
                              >
                                ✗ Hủy
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <nav>
                  <ul className="pagination justify-content-center">
                    <li className={`page-item ${pagination.page === 1 ? 'disabled' : ''}`}>
                      <button 
                        className="page-link" 
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                        disabled={pagination.page === 1}
                      >
                        Trước
                      </button>
                    </li>
                    {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(page => (
                      <li key={page} className={`page-item ${page === pagination.page ? 'active' : ''}`}>
                        <button 
                          className="page-link"
                          onClick={() => setPagination(prev => ({ ...prev, page }))}
                        >
                          {page}
                        </button>
                      </li>
                    ))}
                    <li className={`page-item ${pagination.page === pagination.totalPages ? 'disabled' : ''}`}>
                      <button 
                        className="page-link"
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                        disabled={pagination.page === pagination.totalPages}
                      >
                        Sau
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubscriptionManagement; 