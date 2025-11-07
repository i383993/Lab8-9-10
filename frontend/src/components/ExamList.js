import React from 'react';

const ExamList = ({ exams, onEdit, onDelete, loading }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getGradeBadgeClass = (grade) => {
    if (grade.includes('A+') || grade === 'A') return 'badge-success';
    if (grade.includes('B')) return 'badge-info';
    if (grade.includes('C')) return 'badge-warning';
    return 'badge-danger';
  };

  if (loading && exams.length === 0) {
    return (
      <div className="card">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading exams...</p>
        </div>
      </div>
    );
  }

  if (exams.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📋</div>
          <h3>No Exam Records Found</h3>
          <p>Start by adding your first exam record using the form above.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-title">
        📊 Exam Records ({exams.length})
      </h2>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Subject</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {exams.map((exam) => (
              <tr key={exam._id}>
                <td>
                  <strong>{exam.studentName}</strong>
                </td>
                <td>{exam.subject}</td>
                <td>
                  <strong style={{ fontSize: '1.1rem' }}>{exam.marks}</strong>
                </td>
                <td>
                  <span className={`badge ${getGradeBadgeClass(exam.grade)}`}>
                    {exam.grade}
                  </span>
                </td>
                <td style={{ fontSize: '0.9rem', color: '#666' }}>
                  {formatDate(exam.createdAt)}
                </td>
                <td>
                  <div className="btn-group" style={{ justifyContent: 'flex-start' }}>
                    <button
                      className="btn btn-edit"
                      onClick={() => onEdit(exam)}
                      disabled={loading}
                      title="Edit exam"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => onDelete(exam._id)}
                      disabled={loading}
                      title="Delete exam"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExamList;

