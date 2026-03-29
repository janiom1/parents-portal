import React, { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import StatCard from '../components/StatCard';
import Notification from '../components/Notification';

/** 
 * Attendance Page Component
 * Displays attendance records, calendar view, and leave management
 */
const Attendance = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 1)); // February 2026
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [notification, setNotification] = useState(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  
  // Leave form state
  const [leaveForm, setLeaveForm] = useState({
    startDate: '',
    endDate: '',
    reason: '',
  });

  // National/School Holidays for 2026 (India)
  const holidays2026 = [
    // January
    { date: '2026-01-01', name: 'New Year' },
    { date: '2026-01-26', name: 'Republic Day' },
    // March
    { date: '2026-03-14', name: 'Holi' },
    // April
    { date: '2026-04-02', name: 'Ram Navami' },
    { date: '2026-04-06', name: 'Mahavir Jayanti' },
    { date: '2026-04-10', name: 'Good Friday' },
    // May
    { date: '2026-05-01', name: 'May Day' },
    { date: '2026-05-26', name: 'Vesak (Buddha Purnima)' },
    // July
    { date: '2026-07-07', name: 'Eid al-Adha' },
    // August
    { date: '2026-08-15', name: 'Independence Day' },
    { date: '2026-08-24', name: 'Janmashtami' },
    // September
    { date: '2026-09-13', name: 'Ganesh Chaturthi' },
    // October
    { date: '2026-10-02', name: 'Gandhi Jayanti' },
    { date: '2026-10-05', name: 'Muharram' },
    { date: '2026-10-15', name: 'Dussehra' },
    { date: '2026-10-24', name: 'Diwali' },
    { date: '2026-10-25', name: 'Diwali Holiday' },
    // November
    { date: '2026-11-04', name: 'Guru Nanak Jayanti' },
    // December
    { date: '2026-12-25', name: 'Christmas' },
  ];

  // Leave requests
  const leaveRequests = [
    { id: 1, dates: 'March 5-6, 2026', reason: 'Family Function', status: 'Pending' },
    { id: 2, dates: 'February 19, 2026', reason: 'Medical Appointment', status: 'Approved' },
    { id: 3, dates: 'February 11, 2026', reason: 'Sick Leave', status: 'Approved' },
  ];

  // Student's absence dates (specific dates when student was absent)
  const studentAbsences = [
    '2026-02-26', // Sick leave (not from leave request)
  ];

  // Month names array
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  // Parse approved leave requests and generate date strings
  const getApprovedLeaveDates = () => {
    const leaveDates = [];
    
    leaveRequests.forEach(leave => {
      if (leave.status === 'Approved') {
        // Parse date range from formats like "March 5-6, 2026" or "February 19, 2026"
        const dateMatch = leave.dates.match(/(\w+)\s+(\d+)(?:-(\d+))?,\s+(\d+)/);
        
        if (dateMatch) {
          const monthName = dateMatch[1];
          const startDay = parseInt(dateMatch[2]);
          const endDay = dateMatch[3] ? parseInt(dateMatch[3]) : startDay;
          const year = parseInt(dateMatch[4]);
          
          // Convert month name to month index
          const monthIndex = monthNames.findIndex(m => m === monthName);
          
          if (monthIndex !== -1) {
            // Add all dates in the range
            for (let day = startDay; day <= endDay; day++) {
              const dateStr = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              leaveDates.push(dateStr);
            }
          }
        }
      }
    });
    
    return leaveDates;
  };

  // Function to check if a date is a holiday
  const isHoliday = (year, month, day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const date = new Date(year, month, day);
    const dayOfWeek = date.getDay();
    
    // Check if it's Sunday (0 = Sunday)
    if (dayOfWeek === 0) {
      return true;
    }
    
    // Check if it's in the holidays list
    return holidays2026.some(holiday => holiday.date === dateStr);
  };

  // Function to get attendance status for a specific date
  const getAttendanceStatus = (year, month, day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    
    // Check if it's a holiday (including Sundays)
    if (isHoliday(year, month, day)) {
      return 'H';
    }
    
    // Get all approved leave dates
    const approvedLeaveDates = getApprovedLeaveDates();
    
    // Check if student was absent on this date (either from absences or approved leaves)
    if (studentAbsences.includes(dateStr) || approvedLeaveDates.includes(dateStr)) {
      return 'A';
    }
    
    // Otherwise, mark as present (for past dates in current/past months)
    const currentDate = new Date();
    const checkDate = new Date(year, month, day);
    
    // Only mark as present if the date is in the past
    if (checkDate <= currentDate) {
      return 'P';
    }
    
    // Future dates - no status yet
    return '';
  };

  // Calculate attendance statistics dynamically
  const calculateAttendanceStats = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();
    
    let totalDays = 0;
    let presentDays = 0;
    let absentDays = 0;
    let holidays = 0;
    
    // Calculate for current month up to today
    const today = currentDate.getDate();
    
    for (let day = 1; day <= today; day++) {
      const status = getAttendanceStatus(currentYear, currentMonth, day);
      
      if (status === 'P') {
        presentDays++;
        totalDays++;
      } else if (status === 'A') {
        absentDays++;
        totalDays++;
      } else if (status === 'H') {
        holidays++;
        // Holidays are not counted in total working days
      }
    }
    
    const overallRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;
    
    return {
      overallRate,
      presentDays,
      totalDays,
      absentDays,
      pendingLeave: 2, // From leave requests
      holidays,
    };
  };

  // Attendance statistics
  const attendanceStats = calculateAttendanceStats();

  // Attendance history
  const attendanceHistory = [
    { date: 'Feb 26, 2026', day: 'Wednesday', status: 'Absent', remarks: 'Sick leave' },
    { date: 'Feb 25, 2026', day: 'Tuesday', status: 'Present', remarks: '-' },
    { date: 'Feb 24, 2026', day: 'Monday', status: 'Present', remarks: '-' },
    { date: 'Feb 19, 2026', day: 'Wednesday', status: 'Absent', remarks: 'Medical appointment' },
    { date: 'Feb 18, 2026', day: 'Tuesday', status: 'Present', remarks: '-' },
  ];

  // Generate calendar days
  const generateCalendar = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    
    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day inactive"></div>);
    }

    // Actual days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const status = getAttendanceStatus(year, month, day);
      let className = 'calendar-day';
      
      if (status === 'P') className += ' present';
      else if (status === 'A') className += ' absent';
      else if (status === 'H') className += ' holiday';
      
      // Add tooltip for holiday names
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const holiday = holidays2026.find(h => h.date === dateStr);
      const date = new Date(year, month, day);
      const isSunday = date.getDay() === 0;
      const title = holiday ? holiday.name : (isSunday ? 'Sunday' : '');
      
      days.push(
        <div key={day} className={className} title={title}>
          {day}
        </div>
      );
    }

    return days;
  };

  // Handle month navigation
  const changeMonth = (direction) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + direction));
  };

  // Handle month selection from dropdown
  const handleMonthChange = (e) => {
    const newMonth = parseInt(e.target.value);
    setCurrentMonth(new Date(currentMonth.getFullYear(), newMonth));
  };

  // Handle year selection from dropdown
  const handleYearChange = (e) => {
    const newYear = parseInt(e.target.value);
    setCurrentMonth(new Date(newYear, currentMonth.getMonth()));
  };

  // Student profile (for report)
  const studentProfile = {
    name: 'Ravi Patel',
    class: 'Class 1 - Section A',
  };

  // Download attendance report as PDF
  const downloadAttendanceReport = () => {
    // Check if attendance data is available
    if (!attendanceStats.totalDays || attendanceStats.totalDays === 0) {
      setNotification({
        message: 'No attendance data available to download',
        type: 'error',
      });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    setIsGeneratingPDF(true);
    setNotification({
      message: 'Generating attendance report PDF...',
      type: 'info',
    });

    // Use setTimeout to allow UI to update before generating PDF
    setTimeout(() => {
      try {
        // Create new PDF document
        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();
        
        // Add header
        doc.setFontSize(20);
        doc.setFont('helvetica', 'bold');
        doc.text('ATTENDANCE REPORT', pageWidth / 2, 20, { align: 'center' });
        
        // Add school/date info
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, pageWidth - 15, 30, { align: 'right' });
        
        // Add student information
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('Student Information:', 15, 45);
        
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(11);
        doc.text(`Name: ${studentProfile.name}`, 15, 55);
        doc.text(`Class: ${studentProfile.class}`, 15, 62);
        doc.text(`Month: ${monthNames[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`, 15, 69);
        
        // Add summary statistics
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('Attendance Summary:', 15, 85);
        
        // Create summary table using autoTable
        autoTable(doc, {
          startY: 90,
          head: [['Metric', 'Value']],
          body: [
            ['Total Working Days', attendanceStats.totalDays.toString()],
            ['Days Present', attendanceStats.presentDays.toString()],
            ['Days Absent', attendanceStats.absentDays.toString()],
            ['Attendance Percentage', `${attendanceStats.overallRate}%`],
          ],
          theme: 'grid',
          headStyles: { fillColor: [41, 128, 185], fontSize: 11, fontStyle: 'bold' },
          styles: { fontSize: 10 },
          columnStyles: {
            0: { cellWidth: 80, fontStyle: 'bold' },
            1: { cellWidth: 80 }
          }
        });
        
        // Add date-wise attendance details
        const finalY = doc.previousAutoTable.finalY || 130;
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('Date-wise Attendance:', 15, finalY + 15);
        
        // Generate date-wise attendance data for the table
        const attendanceTableData = [];
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        for (let day = 1; day <= daysInMonth; day++) {
          const status = getAttendanceStatus(year, month, day);
          let statusText = '-';
          
          if (status === 'P') statusText = 'Present';
          else if (status === 'A') statusText = 'Absent';
          else if (status === 'H') {
            // Get holiday name if available
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const holiday = holidays2026.find(h => h.date === dateStr);
            const date = new Date(year, month, day);
            const isSunday = date.getDay() === 0;
            
            statusText = holiday ? `Holiday (${holiday.name})` : (isSunday ? 'Holiday (Sunday)' : 'Holiday');
          }
          
          const date = new Date(year, month, day);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          const dateStr = `${day.toString().padStart(2, '0')} ${monthNames[month].substring(0, 3)}`;
          
          attendanceTableData.push([dateStr, dayName, statusText]);
        }
        
        // Create attendance table using autoTable
        autoTable(doc, {
          startY: finalY + 20,
          head: [['Date', 'Day', 'Status']],
          body: attendanceTableData,
          theme: 'striped',
          headStyles: { 
            fillColor: [41, 128, 185], 
            fontSize: 10, 
            fontStyle: 'bold',
            halign: 'center'
          },
          styles: { fontSize: 8, halign: 'center' },
          columnStyles: {
            0: { cellWidth: 30 },
            1: { cellWidth: 30 },
            2: { cellWidth: 70, halign: 'left' }
          },
          bodyStyles: {
            0: { textColor: [0, 0, 0] }
          },
          didParseCell: function(data) {
            // Color code status cells
            if (data.section === 'body' && data.column.index === 2) {
              const cellText = data.cell.text[0];
              if (cellText === 'Present') {
                data.cell.styles.textColor = [39, 174, 96]; // Green
                data.cell.styles.fontStyle = 'bold';
              } else if (cellText === 'Absent') {
                data.cell.styles.textColor = [231, 76, 60]; // Red
                data.cell.styles.fontStyle = 'bold';
              } else if (cellText.startsWith('Holiday')) {
                data.cell.styles.textColor = [52, 152, 219]; // Blue
                data.cell.styles.fontSize = 7;
              }
            }
          }
        });
        
        // Add footer
        const pageCount = doc.internal.getNumberOfPages();
        doc.setFontSize(8);
        doc.setFont('helvetica', 'italic');
        for (let i = 1; i <= pageCount; i++) {
          doc.setPage(i);
          doc.text(
            `Page ${i} of ${pageCount}`,
            pageWidth / 2,
            doc.internal.pageSize.getHeight() - 10,
            { align: 'center' }
          );
        }
        
        // Save the PDF
        const fileName = `Attendance_Report_Class1_${monthNames[currentMonth.getMonth()]}_${currentMonth.getFullYear()}.pdf`;
        doc.save(fileName);
        
        // Show success notification
        setNotification({
          message: 'Attendance report PDF downloaded successfully!',
          type: 'success',
        });
        setTimeout(() => setNotification(null), 3000);
      } catch (error) {
        console.error('Error generating PDF:', error);
        setNotification({
          message: 'Failed to generate PDF. Please try again.',
          type: 'error',
        });
        setTimeout(() => setNotification(null), 3000);
      } finally {
        setIsGeneratingPDF(false);
      }
    }, 100);
  };

  // Handle leave form submission
  const handleLeaveSubmit = (e) => {
    e.preventDefault();
    setNotification({
      message: 'Leave application submitted successfully! Awaiting approval.',
      type: 'success',
    });
    setShowLeaveForm(false);
    setLeaveForm({ startDate: '', endDate: '', reason: '' });
    setTimeout(() => setNotification(null), 3000);
  };

  // Handle form input changes
  const handleLeaveInputChange = (e) => {
    const { name, value } = e.target;
    setLeaveForm(prev => ({ ...prev, [name]: value }));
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
          <h1><i className="fas fa-calendar-check"></i> Attendance</h1>
          <p>Track Ravi's attendance and apply for leave</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            className="btn-secondary" 
            onClick={downloadAttendanceReport}
            disabled={isGeneratingPDF || !attendanceStats.totalDays}
            style={{
              opacity: isGeneratingPDF || !attendanceStats.totalDays ? 0.6 : 1,
              cursor: isGeneratingPDF || !attendanceStats.totalDays ? 'not-allowed' : 'pointer'
            }}
          >
            <i className={isGeneratingPDF ? 'fas fa-spinner fa-spin' : 'fas fa-download'}></i> 
            {isGeneratingPDF ? 'Generating PDF...' : 'Download Attendance Report (PDF)'}
          </button>
          <button className="btn-primary" onClick={() => setShowLeaveForm(true)}>
            <i className="fas fa-plus"></i> Apply Leave
          </button>
        </div>
      </div>

      {/* Attendance Stats */}
      <div className="stats-grid">
        <StatCard
          type="success"
          icon="fas fa-check-circle"
          title={`${attendanceStats.overallRate}%`}
          subtitle="Overall Attendance"
        >
          {attendanceStats.presentDays} of {attendanceStats.totalDays} days
        </StatCard>

        <StatCard
          type="info"
          icon="fas fa-calendar-day"
          title={`${attendanceStats.presentDays} Days`}
          subtitle="Days Present"
        >
          This month
        </StatCard>

        <StatCard
          type="warning"
          icon="fas fa-calendar-times"
          title={`${attendanceStats.absentDays} Days`}
          subtitle="Days Absent"
        >
          This month
        </StatCard>

        <StatCard
          type="primary"
          icon="fas fa-hourglass-half"
          title={`${attendanceStats.pendingLeave} Days`}
          subtitle="Pending Leave"
        >
          Awaiting approval
        </StatCard>
      </div>

      {/* Main Content Grid */}
      <div className="page-grid">
        {/* Calendar View */}
        <div className="page-card calendar-card">
          <div className="card-header">
            <h2>
              <i className="fas fa-calendar"></i> Attendance Calendar
            </h2>
            <div className="calendar-nav" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              {/* Month Selector */}
              <select 
                value={currentMonth.getMonth()}
                onChange={handleMonthChange}
                style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: '1px solid var(--border-color)',
                  background: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                {monthNames.map((month, index) => (
                  <option key={index} value={index}>{month}</option>
                ))}
              </select>
              
              {/* Year Selector */}
              <select 
                value={currentMonth.getFullYear()}
                onChange={handleYearChange}
                style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: '1px solid var(--border-color)',
                  background: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                {[2024, 2025, 2026, 2027].map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
              
              {/* Navigation Arrows */}
              <button className="btn-icon" onClick={() => changeMonth(-1)}>
                <i className="fas fa-chevron-left"></i>
              </button>
              <button className="btn-icon" onClick={() => changeMonth(1)}>
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>
          <div className="card-body">
            <div className="calendar">
              {/* Calendar Header */}
              <div className="calendar-header">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="calendar-day-name">{day}</div>
                ))}
              </div>
              {/* Calendar Body */}
              <div className="calendar-body">{generateCalendar()}</div>
            </div>
            
            {/* Calendar Legend */}
            <div className="calendar-legend">
              <div className="legend-item">
                <span className="legend-color present"></span>
                <span>Present</span>
              </div>
              <div className="legend-item">
                <span className="legend-color absent"></span>
                <span>Absent</span>
              </div>
              <div className="legend-item">
                <span className="legend-color holiday"></span>
                <span>Holiday</span>
              </div>
            </div>
          </div>
        </div>

        {/* Leave Requests */}
        <div className="page-card">
          <div className="card-header">
            <h2><i className="fas fa-file-alt"></i> Leave Requests</h2>
          </div>
          <div className="card-body">
            <div className="leave-list">
              {leaveRequests.map((leave) => (
                <div className="leave-item" key={leave.id}>
                  <div className="leave-info">
                    <h4>{leave.dates}</h4>
                    <p>{leave.reason}</p>
                  </div>
                  <span className={`status-badge ${leave.status.toLowerCase()}`}>
                    {leave.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Attendance History */}
        <div className="page-card full-width">
          <div className="card-header">
            <h2><i className="fas fa-history"></i> Attendance History</h2>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Day</th>
                    <th>Status</th>
                    <th>Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceHistory.map((record, index) => (
                    <tr key={index}>
                      <td>{record.date}</td>
                      <td>{record.day}</td>
                      <td>
                        <span className={`status-badge ${record.status.toLowerCase()}`}>
                          {record.status}
                        </span>
                      </td>
                      <td>{record.remarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Leave Application Modal */}
      {showLeaveForm && (
        <div className="modal-overlay" onClick={() => setShowLeaveForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2><i className="fas fa-calendar-plus"></i> Apply for Leave</h2>
              <button className="modal-close" onClick={() => setShowLeaveForm(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleLeaveSubmit} style={{ padding: '24px' }}>
              <div className="form-group">
                <label htmlFor="startDate">
                  <i className="fas fa-calendar-day"></i> From Date
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={leaveForm.startDate}
                  onChange={handleLeaveInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    fontSize: '14px',
                    marginTop: '8px',
                  }}
                />
              </div>
              
              <div className="form-group" style={{ marginTop: '16px' }}>
                <label htmlFor="endDate">
                  <i className="fas fa-calendar-check"></i> To Date
                </label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={leaveForm.endDate}
                  onChange={handleLeaveInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    fontSize: '14px',
                    marginTop: '8px',
                  }}
                />
              </div>
              
              <div className="form-group" style={{ marginTop: '16px' }}>
                <label htmlFor="reason">
                  <i className="fas fa-comment"></i> Reason for Leave
                </label>
                <textarea
                  id="reason"
                  name="reason"
                  value={leaveForm.reason}
                  onChange={handleLeaveInputChange}
                  rows="4"
                  placeholder="Please provide a reason for leave application..."
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    fontSize: '14px',
                    marginTop: '8px',
                    resize: 'vertical',
                    fontFamily: 'Inter, sans-serif',
                  }}
                ></textarea>
              </div>
              
              <div className="form-actions" style={{ marginTop: '24px', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setShowLeaveForm(false);
                    setLeaveForm({ startDate: '', endDate: '', reason: '' });
                  }}
                >
                  <i className="fas fa-times"></i> Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <i className="fas fa-paper-plane"></i> Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;
