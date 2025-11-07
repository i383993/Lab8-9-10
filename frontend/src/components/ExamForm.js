import React, { useState, useEffect } from 'react';

const ExamForm = ({ onSubmit, editingExam, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    subject: '',
    marks: '',
    grade: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingExam) {
      setFormData({
        studentName: editingExam.studentName || '',
        subject: editingExam.subject || '',
        marks: editingExam.marks || '',
        grade: editingExam.grade || '',
      });
    } else {
      resetForm();
    }
  }, [editingExam]);

  const resetForm = () => {
    setFormData({
      studentName: '',
      subject: '',
      marks: '',
      grade: '',
    });
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.marks) {
      newErrors.marks = 'Marks are required';
    } else if (isNaN(formData.marks) || parseFloat(formData.marks) < 0) {
      newErrors.marks = 'Marks must be a valid non-negative number';
    }

    if (!formData.grade.trim()) {
      newErrors.grade = 'Grade is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const examData = {
      studentName: formData.studentName.trim(),
      subject: formData.subject.trim(),
      marks: parseFloat(formData.marks),
      grade: formData.grade.trim().toUpperCase(),
    };

    const success = await onSubmit(examData);
    if (success && !editingExam) {
      resetForm();
    }
  };

  const handleCancel = () => {
    resetForm();
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">
        {editingExam ? '✏️ Edit Exam Record' : '➕ Add New Exam Record'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="studentName">
              Student Name <span style={{ color: 'red' }}>*</span>
            </label>
            <input
              type="text"
              id="studentName"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              placeholder="Enter student name"
              disabled={loading}
            />
            {errors.studentName && (
              <span style={{ color: 'red', fontSize: '0.85rem', marginTop: '5px', display: 'block' }}>
                {errors.studentName}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="subject">
              Subject <span style={{ color: 'red' }}>*</span>
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Enter subject"
              disabled={loading}
            />
            {errors.subject && (
              <span style={{ color: 'red', fontSize: '0.85rem', marginTop: '5px', display: 'block' }}>
                {errors.subject}
              </span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="marks">
              Marks <span style={{ color: 'red' }}>*</span>
            </label>
            <input
              type="number"
              id="marks"
              name="marks"
              value={formData.marks}
              onChange={handleChange}
              placeholder="Enter marks"
              min="0"
              step="0.01"
              disabled={loading}
            />
            {errors.marks && (
              <span style={{ color: 'red', fontSize: '0.85rem', marginTop: '5px', display: 'block' }}>
                {errors.marks}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="grade">
              Grade <span style={{ color: 'red' }}>*</span>
            </label>
            <select
              id="grade"
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              disabled={loading}
            >
              <option value="">Select grade</option>
              <option value="A+">A+</option>
              <option value="A">A</option>
              <option value="B+">B+</option>
              <option value="B">B</option>
              <option value="C+">C+</option>
              <option value="C">C</option>
              <option value="D+">D+</option>
              <option value="D">D</option>
              <option value="F">F</option>
            </select>
            {errors.grade && (
              <span style={{ color: 'red', fontSize: '0.85rem', marginTop: '5px', display: 'block' }}>
                {errors.grade}
              </span>
            )}
          </div>
        </div>

        <div className="btn-group" style={{ marginTop: '20px' }}>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? '⏳ Processing...' : editingExam ? '💾 Update Exam' : '➕ Add Exam'}
          </button>
          {editingExam && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
              disabled={loading}
            >
              ❌ Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ExamForm;

