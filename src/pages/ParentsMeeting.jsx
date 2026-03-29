import React, { useState } from 'react';
import Notification from '../components/Notification';

/**
 * Parents Meeting Page Component
 * Allows parents to request meetings with teachers and view scheduled meetings
 */
const ParentsMeeting = () => {
  const [notification, setNotification] = useState(null);
  const [showMeetingForm, setShowMeetingForm] = useState(false);
  
  // Meeting request form state
  const [meetingForm, setMeetingForm] = useState({
    teacherName: '',
    subject: '',
    preferredDate: '',
    preferredTime: '',

    additionalNotes: '',
  });

  // National/School Holidays for 2026 (from Attendance page)
  const holidays2026 = [
    { date: '2026-01-01', name: 'New Year' },
    { date: '2026-01-26', name: 'Republic Day' },
    { date: '2026-03-14', name: 'Holi' },
    { date: '2026-04-02', name: 'Ram Navami' },
    { date: '2026-04-06', name: 'Mahavir Jayanti' },
    { date: '2026-04-10', name: 'Good Friday' },
    { date: '2026-05-01', name: 'May Day' },
    { date: '2026-05-26', name: 'Vesak (Buddha Purnima)' },
    { date: '2026-07-07', name: 'Eid al-Adha' },
    { date: '2026-08-15', name: 'Independence Day' },
    { date: '2026-08-24', name: 'Janmashtami' },
    { date: '2026-09-13', name: 'Ganesh Chaturthi' },
    { date: '2026-10-02', name: 'Gandhi Jayanti' },
    { date: '2026-10-05', name: 'Muharram' },
    { date: '2026-10-15', name: 'Dussehra' },
    { date: '2026-10-24', name: 'Diwali' },
    { date: '2026-10-25', name: 'Diwali Holiday' },
    { date: '2026-11-04', name: 'Guru Nanak Jayanti' },
    { date: '2026-12-25', name: 'Christmas' },
  ];

  // Check if a date is a holiday or Sunday
  const isHolidayOrSunday = (dateStr) => {
    const date = new Date(dateStr);
    const dayOfWeek = date.getDay();
    return dayOfWeek === 0 || holidays2026.some(holiday => holiday.date === dateStr);
  };

  // Available teachers
  const teachers = [
    { name: 'Ms. Emily Carter', subject: 'English' },
    { name: 'Mr. Robert Smith', subject: 'Mathematics' },
    { name: 'Mrs. Priya Sharma', subject: 'EVS' },
    { name: 'Ms. Anjali Patel', subject: 'Gujarati' },
    { name: 'Mr. Rajesh Kumar', subject: 'Hindi' },
    { name: 'Mr. David Brown', subject: 'Class Teacher' },
  ];

  // Available time slots (9 AM to 2 PM)
  const timeSlots = [
    '9:00 AM - 9:30 AM',
    '9:30 AM - 10:00 AM',
    '10:00 AM - 10:30 AM',
    '10:30 AM - 11:00 AM',
    '11:00 AM - 11:30 AM',
    '11:30 AM - 12:00 PM',
    '12:00 PM - 12:30 PM',
    '12:30 PM - 1:00 PM',
    '1:00 PM - 1:30 PM',
    '1:30 PM - 2:00 PM',
  ];

  // Scheduled meetings
  const [scheduledMeetings, setScheduledMeetings] = useState([
    {
      id: 1,
      teacherName: 'Ms. Emily Carter',
      subject: 'English',
      date: 'March 15, 2026',
      time: '10:00 AM - 10:30 AM',
      status: 'Confirmed',
    },
    {
      id: 2,
      teacherName: 'Mr. Robert Smith',
      subject: 'Mathematics',
      date: 'March 20, 2026',
      time: '11:00 AM - 11:30 AM',
      status: 'Pending',
    },
  ]);

  // Meeting requests (pending approval)
  const [meetingRequests, setMeetingRequests] = useState([
    {
      id: 3,
      teacherName: 'Mrs. Priya Sharma',
      subject: 'EVS',
      requestedDate: 'March 18, 2026',
      requestedTime: '1:00 PM - 1:30 PM',
      status: 'Awaiting Response',
    },
  ]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMeetingForm({
      ...meetingForm,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmitRequest = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!meetingForm.teacherName || !meetingForm.preferredDate || !meetingForm.preferredTime) {
      setNotification({
        message: 'Please fill in all required fields',
        type: 'error',
      });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    // Check if selected date is a holiday or Sunday
    if (isHolidayOrSunday(meetingForm.preferredDate)) {
      setNotification({
        message: 'Cannot schedule meetings on holidays or Sundays. Please select a different date.',
        type: 'error',
      });
      setTimeout(() => setNotification(null), 4000);
      return;
    }

    // Create new meeting request
    const newRequest = {
      id: Date.now(),
      teacherName: meetingForm.teacherName,
      subject: teachers.find(t => t.name === meetingForm.teacherName)?.subject || meetingForm.subject,
      requestedDate: new Date(meetingForm.preferredDate).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      requestedTime: meetingForm.preferredTime,
      additionalNotes: meetingForm.additionalNotes,
      status: 'Awaiting Response',
    };

    // Add to requests list
    setMeetingRequests([newRequest, ...meetingRequests]);

    // Show success notification
    setNotification({
      message: 'Meeting request submitted successfully! You will receive a confirmation soon.',
      type: 'success',
    });
    setTimeout(() => setNotification(null), 4000);

    // Reset form and close
    setMeetingForm({
      teacherName: '',
      subject: '',
      preferredDate: '',
      preferredTime: '',
      additionalNotes: '',
    });
    setShowMeetingForm(false);
  };

  // Cancel meeting request
  const handleCancelRequest = (requestId) => {
    const confirmed = window.confirm('Are you sure you want to cancel this meeting request?');
    if (confirmed) {
      setMeetingRequests(meetingRequests.filter(req => req.id !== requestId));
      setNotification({
        message: 'Meeting request cancelled',
        type: 'info',
      });
      setTimeout(() => setNotification(null), 3000);
    }
  };

  return (
    <div className="content-wrapper">
      {/* Notification */}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1><i className="fas fa-users"></i> Parents Meeting</h1>
          <p>Schedule meetings with teachers to discuss your child's progress</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => setShowMeetingForm(!showMeetingForm)}
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            color: 'white',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
          }}
        >
          <i className={`fas fa-${showMeetingForm ? 'times' : 'plus'}`}></i>
          {showMeetingForm ? 'Cancel' : 'Request Meeting'}
        </button>
      </div>

      {/* Meeting Request Form */}
      {showMeetingForm && (
        <div className="page-card" style={{ marginBottom: '24px' }}>
          <div className="card-header">
            <h2><i className="fas fa-calendar-plus"></i> Request a Meeting</h2>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmitRequest}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                {/* Teacher Selection */}
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Select Teacher <span style={{ color: 'red' }}>*</span>
                  </label>
                  <select
                    name="teacherName"
                    value={meetingForm.teacherName}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '14px',
                    }}
                  >
                    <option value="">Choose a teacher</option>
                    {teachers.map((teacher, index) => (
                      <option key={index} value={teacher.name}>
                        {teacher.name} - {teacher.subject}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date */}
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Preferred Date <span style={{ color: 'red' }}>*</span>
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={meetingForm.preferredDate}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '14px',
                    }}
                  />
                </div>

                {/* Preferred Time */}
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Preferred Time Slot <span style={{ color: 'red' }}>*</span>
                  </label>
                  <select
                    name="preferredTime"
                    value={meetingForm.preferredTime}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '14px',
                    }}
                  >
                    <option value="">Choose a time slot</option>
                    {timeSlots.map((slot, index) => (
                      <option key={index} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Additional Notes */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Additional Notes (Optional)
                </label>
                <textarea
                  name="additionalNotes"
                  value={meetingForm.additionalNotes}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Any specific topics or concerns you'd like to discuss..."
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontFamily: 'inherit',
                    resize: 'vertical',
                  }}
                />
              </div>

              {/* Submit Button */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setShowMeetingForm(false)}
                  style={{
                    padding: '12px 24px',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: 'white',
                    color: 'var(--text-primary)',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '12px 24px',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                  }}
                >
                  <i className="fas fa-paper-plane" style={{ marginRight: '8px' }}></i>
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmed Meetings */}
      <div className="page-card" style={{ marginBottom: '24px' }}>
        <div className="card-header">
          <h2><i className="fas fa-calendar-check"></i> Confirmed Meetings</h2>
        </div>
        <div className="card-body">
          {scheduledMeetings.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {scheduledMeetings.map((meeting) => (
                <div
                  key={meeting.id}
                  style={{
                    padding: '20px',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    background: meeting.status === 'Confirmed' ? '#f0fdf4' : '#fff7ed',
                    borderLeft: `4px solid ${meeting.status === 'Confirmed' ? '#22c55e' : '#f59e0b'}`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: '12px' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                        {meeting.teacherName}
                      </h3>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                        <i className="fas fa-book" style={{ marginRight: '8px', width: '16px' }}></i>
                        Subject: {meeting.subject}
                      </p>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                        <i className="fas fa-calendar" style={{ marginRight: '8px', width: '16px' }}></i>
                        {meeting.date}
                      </p>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                        <i className="fas fa-clock" style={{ marginRight: '8px', width: '16px' }}></i>
                        {meeting.time}
                      </p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                      <span
                        style={{
                          padding: '6px 16px',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: 600,
                          background: meeting.status === 'Confirmed' ? '#22c55e' : '#f59e0b',
                          color: 'white',
                        }}
                      >
                        {meeting.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px' }}>
              No confirmed meetings yet
            </p>
          )}
        </div>
      </div>

      {/* Pending Meeting Requests */}
      <div className="page-card">
        <div className="card-header">
          <h2><i className="fas fa-clock"></i> Pending Meeting Requests</h2>
        </div>
        <div className="card-body">
          {meetingRequests.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {meetingRequests.map((request) => (
                <div
                  key={request.id}
                  style={{
                    padding: '20px',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    background: '#fef3c7',
                    borderLeft: '4px solid #eab308',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: '12px' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                        {request.teacherName}
                      </h3>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                        <i className="fas fa-book" style={{ marginRight: '8px', width: '16px' }}></i>
                        Subject: {request.subject}
                      </p>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                        <i className="fas fa-calendar" style={{ marginRight: '8px', width: '16px' }}></i>
                        Requested Date: {request.requestedDate}
                      </p>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                        <i className="fas fa-clock" style={{ marginRight: '8px', width: '16px' }}></i>
                        Requested Time: {request.requestedTime}
                      </p>
                      {request.additionalNotes && (
                        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px', fontStyle: 'italic' }}>
                          <i className="fas fa-sticky-note" style={{ marginRight: '8px', width: '16px' }}></i>
                          Notes: {request.additionalNotes}
                        </p>
                      )}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                      <span
                        style={{
                          padding: '6px 16px',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: 600,
                          background: '#eab308',
                          color: 'white',
                        }}
                      >
                        {request.status}
                      </span>
                      <button
                        onClick={() => handleCancelRequest(request.id)}
                        style={{
                          padding: '8px 16px',
                          border: '1px solid #ef4444',
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          background: 'white',
                          color: '#ef4444',
                          marginTop: '8px',
                        }}
                      >
                        <i className="fas fa-times" style={{ marginRight: '4px' }}></i>
                        Cancel Request
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px' }}>
              No pending meeting requests
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ParentsMeeting;
