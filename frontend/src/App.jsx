import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [applications, setApplications] = useState([]);
  const [activePage, setActivePage] = useState('dashboard');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    jobRole: '',
    location: '',
    jobType: 'Full-time',
    appliedDate: '',
    jobLink: '',
    status: 'Applied',
    notes: ''
  });

  const [formError, setFormError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  
    useEffect(() => {
      fetch('http://localhost:5000/api/applications')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch applications');
        }
        return response.json();
      })
      .then(data => {
        setApplications(data.applications);
      })
      .catch(error => {
        setFetchError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
    }, []);

  const handleChange = (event) => {
  const { name, value } = event.target;

  setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setFormError('');

    try {
      const payload = { ...formData };

      if (!payload.appliedDate) {
        delete payload.appliedDate;
      }

      const isEditing = editingId !== null;

      const url = isEditing
        ? `http://localhost:5000/api/applications/${editingId}`
        : 'http://localhost:5000/api/applications';

      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save application');
      }

      if (isEditing) {
        setApplications(prev =>
          prev.map(app =>
            app._id === editingId ? data.application : app
          )
        );
      } else {
        setApplications(prev => [...prev, data.application]);
      }

      setShowForm(false);
      setEditingId(null);

      setFormData({
        companyName: '',
        jobRole: '',
        location: '',
        jobType: 'Full-time',
        appliedDate: '',
        jobLink: '',
        status: 'Applied',
        notes: ''
      });

    } catch (error) {
      setFormError(error.message);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    );
    if (!confirmDelete) {
      return;
    }
    try {
      const response = await fetch(
        `http://localhost:5000/api/applications/${id}`, 
        {
          method: 'DELETE'
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete application');
      }
      setApplications(prev =>
        prev.filter(app => app._id !== id)
      );
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (app) => {
    setEditingId(app._id);
    setFormData({
      companyName: app.companyName || '',
      jobRole: app.jobRole || '',
      location: app.location || '',
      jobType: app.jobType || 'Full-time',
      appliedDate: app.appliedDate
        ? app.appliedDate.split('T')[0]
        : '',
      jobLink: app.jobLink || '',
      status: app.status || 'Applied',
      notes: app.notes || ''
    });

    setShowForm(true);
  };

  const filteredApplications = applications.filter(app => {
    const matchesSearch = 
      app.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.jobRole.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === 'All' || app.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">CareerTrack</h2>
        <nav className="sidebar-nav">
          <button className={`nav-link ${activePage === 'dashboard' ? 'active' : ''}`} onClick={() => setActivePage('dashboard')}>Dashboard</button>
          <button className={`nav-link ${activePage === 'applications' ? 'active' : ''}`} onClick={() => setActivePage('applications')}>Applications</button>
        </nav>
        <div className="sidebar-bottom">
          <p>Track your career journey</p>
        </div>
      </aside>

      {/*Main Content */}
      <main className="main-content" id="dashboard">
        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1>{activePage === 'dashboard' ? 'Dashboard' : 'Applications'}</h1>
            <p>{activePage === 'dashboard' ? "Welcome back! Here's an overview of your job search." : 'Manage and track all your job applications.'}</p>
          </div>

          <button className="add-button" onClick={() => setShowForm(!showForm)}>
            + Add Application
          </button>
        </header>

        {/* Add Application Form */}
        {showForm && (
          <section className="applications-section add-form-section">
            <div className='section-header'>
              <h2>{editingId ? 'Edit Application' : 'Add New Application'}</h2>
            </div>
            {formError && (
              <p className='form-error'>{formError}</p>
            )}
            <form onSubmit={handleSubmit}>
              <div className='form-grid'>
                <input type='text' name= "companyName" placeholder='Company Name' value={formData.companyName} onChange={handleChange} required/>
                <input type='text' name="jobRole" placeholder='Job Role' value={formData.jobRole} onChange={handleChange} required/>
                <input type='text' name="location" placeholder='Location' value={formData.location} onChange={handleChange}/>

                <select name="jobType" value={formData.jobType} onChange={handleChange} defaultValue="Full-time">
                  <option value="Full-time">Full-time</option>
                  <option value="Internship">Internship</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                </select>

                <input type='date' name="appliedDate" value={formData.appliedDate} onChange={handleChange}/>
                <input type='url' name="jobLink" placeholder='Job Link' value={formData.jobLink} onChange={handleChange}/>

                <select name="status" defaultValue="Applied" value={formData.status} onChange={handleChange}>
                  <option value="Applied">Applied</option>
                  <option value="Assessment">Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Withdrawn">Withdrawn</option>
                </select>
              </div>

              <textarea name="notes" placeholder='Additional Notes' rows="3" value={formData.notes} onChange={handleChange}/>

              <div className='form-actions'>
                <button type="button" onClick={() => {
                  setShowForm(false);
                  setEditingId(null);

                  setFormData({
                    companyName: '',
                    jobRole: '',
                    location: '',
                    jobType: 'Full-time',
                    appliedDate: '',
                    jobLink: '',
                    status: 'Applied',
                    notes: ''
                  });
                }}>Cancel</button>
                <button type="Submit" className="add-button">{editingId ? 'Update Application' : 'Save Application'}</button>
              </div>
            </form>
          </section>
        )}

        {/* Statistics */}
        {activePage === 'dashboard' && ( 
          <> 
          <div className='welcome-banner'>
            <div>
              <h2>Welcome to CareerTrack!</h2>
            <p>Stay organized and keep track of your job search journey.</p>
            </div>
          </div>
          <section className="stats-container">
            <div className="stat-card">
              <p>Total Applications</p>
              <h2>{applications.length}</h2>
            </div>

            <div className="stat-card">
              <p>Applied</p>
              <h2>{applications.filter(app => app.status === 'Applied').length}</h2>
            </div>

            <div className="stat-card">
              <p>Interviews</p>
              <h2>{applications.filter(app => app.status === 'Interview').length}</h2>
            </div>

            <div className="stat-card">
              <p>Offers</p>
              <h2>{applications.filter(app => app.status === 'Selected').length}</h2>
            </div>

          </section>
          <div className='dashboard-bottom'>
          <section className="pipeline-section">
            <div className="section-header">
              <h2>Application Pipeline</h2>
              <p>Track the progress of your job applications.</p>
            </div>

            <div className="pipeline-list">
              {['Applied', 'Assessment', 'Interview', 'Selected', 'Rejected', 'Withdrawn'].map((status) => {
                const count = applications.filter(
                  (app) => app.status === status
                ).length;

                const percentage = applications.length
                  ? (count / applications.length) * 100
                  : 0;

                return (
                  <div className="pipeline-item" key={status}>
                    <div className="pipeline-info">
                      <span>{status}</span>
                      <strong>{count}</strong>
                    </div>

                    <div className="pipeline-bar">
                      <div
                        className="pipeline-fill"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
          <section className="insights-section">
            <h2>Job Search Insights</h2>
            <div className='insight-highlight'>
              <span className='insight-icon'>✦</span>

            <h3>
              {applications.filter(app => app.status === 'Interview').length > 0
                ? "You're making progress!"
                : "Keep moving forward!"}
            </h3>
            </div>

            <p>
              You currently have <strong>{applications.filter(app => app.status === 'Interview').length}</strong>
              {' '}applications in the Interview stage.
            </p>
            <div className='insight-divider'></div>
            <div className='insight-tip'>
              <h4>Your Next Step</h4>
            <p>
              {applications.filter(app => app.status === 'Interview').length > 0 
              ? 'Prepare for your upcoming interviews and research the companies.' :
              "Keep applying to relevant opportunities and follow up on your applications."}
            </p>
            </div>
          </section>
          </div>
          </>
        )}

        {/*React Application */}
        {activePage === 'applications' && ( 
          <section className="applications-section" id="applications">
            <div className="section-header">
              <h2>Recent Applications</h2>

              <div className='filter-container'>
                <input type='text' placeholder='Search company or job role...' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/>
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                  <option value="All">All Statuses</option>
                  <option value="Applied">Applied</option>
                  <option value="Assessment">Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Withdrawn">Withdrawn</option>
                </select>
              </div>
            </div>
            {loading ? (
              <div className='empty-state'>
                <h3>Loading applications...</h3>
              </div>
              ) : fetchError ? (
                <div className='empty-state'>
                  <h3>Unable to load applications</h3>
                  <p>{fetchError}</p>
                </div>
              ) : filteredApplications.length === 0 ? (
              <div className="empty-state">
              <h3>{applications.length === 0 ? 'No applications yet' : 'No matching applications found'}</h3>
              <p>{applications.length === 0 ? 'Start tracking your job search by adding your first application.' : 'Try changing your search or status filter.'}</p>
            </div>
              ): (
                <div className="application-list">
                  {filteredApplications.map(app => (
                    <div className="application-card" key={app._id}>
                      <div>
                        <h3>{app.companyName}</h3>
                        <p>{app.jobRole}</p>
                        <p>{app.location || 'Location not specified'}</p>
                      </div>

                      <div>
                        <p>Status: {' '} <span className={`status-badge status-${app.status.toLowerCase()}`}>{app.status}</span></p>
                        <p>
                          Applied on:{' '}
                          {new Date(app.appliedDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className='card-actions'>
                        <button className='edit-button' onClick={() => handleEdit(app)}>Edit</button>
                        <button className='delete-button' onClick={() => handleDelete(app._id)}>Delete</button>
                    </div>
                    </div>
                  ))}
                </div>
              )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App