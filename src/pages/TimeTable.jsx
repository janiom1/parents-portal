import React from 'react';

/**
 * Time Table Page Component
 * Displays the class schedule (read-only, shared by admin)
 */
const TimeTable = () => {
  // Weekly timetable data (shared by admin - read only)
  const timetableData = {
    classInfo: {
      className: 'Class 1 - Section A',
      academicYear: '2025-2026',
      classTeacher: 'Mr. David Brown',
    },
    schedule: [
      {
        time: '07:00 - 07:40',
        label: 'Lecture 1',
        monday: { subject: 'Sanskrit', teacher: 'Manoj Trivedi' },
        tuesday: { subject: 'Sanskrit', teacher: 'Manoj Trivedi' },
        wednesday: { subject: 'Gujarati', teacher: 'TBD' },
        thursday: { subject: 'Science', teacher: 'Naveen Mehta' },
        friday: { subject: 'Science', teacher: 'Naveen Mehta' },
        saturday: { subject: 'Computer', teacher: 'Priya Verma' },
      },
      {
        time: '07:40 - 08:20',
        label: 'Lecture 2',
        monday: { subject: 'Mathematics', teacher: 'Amit Verma' },
        tuesday: { subject: 'English', teacher: 'Harish Thakur' },
        wednesday: { subject: 'Mathematics', teacher: 'Amit Verma' },
        thursday: { subject: 'Social Science', teacher: 'Keshav Pandey' },
        friday: { subject: 'Gujarati', teacher: 'TBD' },
        saturday: { subject: 'Sanskrit', teacher: 'Manoj Trivedi' },
      },
      {
        time: '08:20 - 09:00',
        label: 'Lecture 3',
        monday: { subject: 'PT', teacher: 'Anita Kulkarni' },
        tuesday: { subject: 'Mathematics', teacher: 'Amit Verma' },
        wednesday: { subject: 'Computer', teacher: 'Priya Verma' },
        thursday: { subject: 'English', teacher: 'Harish Thakur' },
        friday: { subject: 'Sanskrit', teacher: 'Manoj Trivedi' },
        saturday: { subject: 'Mathematics', teacher: 'Amit Verma' },
      },
      {
        time: '09:00 - 09:20',
        label: 'Break',
        monday: { subject: '', teacher: '', isEmpty: true },
        tuesday: { subject: '', teacher: '', isEmpty: true },
        wednesday: { subject: '', teacher: '', isEmpty: true },
        thursday: { subject: '', teacher: '', isEmpty: true },
        friday: { subject: '', teacher: '', isEmpty: true },
        saturday: { subject: 'Break', teacher: '', isBreak: true },
      },
      {
        time: '09:20 - 09:40',
        label: 'Lecture 4',
        monday: { subject: 'Science', teacher: 'Naveen Mehta' },
        tuesday: { subject: 'Gujarati', teacher: 'TBD' },
        wednesday: { subject: 'Science', teacher: 'Naveen Mehta' },
        thursday: { subject: 'Drawing', teacher: 'Dinesh Patel' },
        friday: { subject: 'Computer', teacher: 'Priya Verma' },
        saturday: { subject: 'Science', teacher: 'Naveen Mehta' },
      },
      {
        time: '09:40 - 10:00',
        label: 'Break',
        monday: { subject: 'Break', teacher: '', isBreak: true },
        tuesday: { subject: 'Break', teacher: '', isBreak: true },
        wednesday: { subject: 'Break', teacher: '', isBreak: true },
        thursday: { subject: 'Break', teacher: '', isBreak: true },
        friday: { subject: 'Break', teacher: '', isBreak: true },
        saturday: { subject: '', teacher: '', isEmpty: true },
      },
      {
        time: '10:00 - 10:40',
        label: 'Lecture 5',
        monday: { subject: 'Computer', teacher: 'Priya Verma' },
        tuesday: { subject: 'PT', teacher: 'Anita Kulkarni' },
        wednesday: { subject: 'Sanskrit', teacher: 'Manoj Trivedi' },
        thursday: { subject: 'Hindi', teacher: 'Jyoti Agarwal' },
        friday: { subject: 'English', teacher: 'Harish Thakur' },
        saturday: { subject: 'Gujarati', teacher: 'TBD' },
      },
      {
        time: '10:40 - 11:20',
        label: 'Lecture 6',
        monday: { subject: 'Gujarati', teacher: 'TBD' },
        tuesday: { subject: 'Computer', teacher: 'Priya Verma' },
        wednesday: { subject: 'English', teacher: 'Harish Thakur' },
        thursday: { subject: 'Gujarati', teacher: 'TBD' },
        friday: { subject: 'Mathematics', teacher: 'Amit Verma' },
        saturday: { subject: 'Drawing', teacher: 'Dinesh Patel' },
      },
      {
        time: '11:20 - 12:00',
        label: 'Lecture 7',
        monday: { subject: 'Social Science', teacher: 'Keshav Pandey' },
        tuesday: { subject: 'Hindi', teacher: 'Jyoti Agarwal' },
        wednesday: { subject: 'Hindi', teacher: 'Jyoti Agarwal' },
        thursday: { subject: 'Mathematics', teacher: 'Amit Verma' },
        friday: { subject: 'Social Science', teacher: 'Keshav Pandey' },
        saturday: { subject: '', teacher: '', isEmpty: true },
      },
    ],
  };

  // Subject colors for visual distinction
  const subjectColors = {
    Sanskrit: { bg: '#fff3e0', border: '#f57c00', text: '#e65100' },
    Mathematics: { bg: '#dbeafe', border: '#3b82f6', text: '#1e3a8a' },
    PT: { bg: '#d1fae5', border: '#10b981', text: '#064e3b' },
    English: { bg: '#fef3c7', border: '#f59e0b', text: '#92400e' },
    Science: { bg: '#e0f2f1', border: '#00897b', text: '#004d40' },
    Computer: { bg: '#e0e7ff', border: '#6366f1', text: '#312e81' },
    Gujarati: { bg: '#fbcfe8', border: '#ec4899', text: '#831843' },
    'Social Science': { bg: '#ede7f6', border: '#5e35b1', text: '#311b92' },
    Hindi: { bg: '#fce7f3', border: '#ec4899', text: '#831843' },
    Drawing: { bg: '#fed7aa', border: '#f97316', text: '#7c2d12' },
  };

  const getSubjectStyle = (subject) => {
    return subjectColors[subject] || { bg: '#f3f4f6', border: '#9ca3af', text: '#374151' };
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  return (
    <div className="content-wrapper">
      {/* Page Header */}
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div>
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <i className="fas fa-table"></i> Time Table
          </h1>
          <p>Class schedule for {timetableData.classInfo.className}</p>
        </div>
        <div style={{ 
          padding: '12px 20px', 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '8px',
          color: 'white',
          fontSize: '13px',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <i className="fas fa-lock"></i>
          Read Only
        </div>
      </div>

      {/* Class Information Card */}
      <div className="page-card" style={{ marginBottom: '24px' }}>
        <div className="card-body">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '20px',
            alignItems: 'center'
          }}>
            <div>
              <label style={{ 
                fontSize: '12px', 
                color: 'var(--text-secondary)', 
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                display: 'block',
                marginBottom: '6px'
              }}>
                Class
              </label>
              <p style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {timetableData.classInfo.className}
              </p>
            </div>
            <div>
              <label style={{ 
                fontSize: '12px', 
                color: 'var(--text-secondary)', 
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                display: 'block',
                marginBottom: '6px'
              }}>
                Academic Year
              </label>
              <p style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {timetableData.classInfo.academicYear}
              </p>
            </div>
            <div>
              <label style={{ 
                fontSize: '12px', 
                color: 'var(--text-secondary)', 
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                display: 'block',
                marginBottom: '6px'
              }}>
                Class Teacher
              </label>
              <p style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {timetableData.classInfo.classTeacher}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Timetable Card */}
      <div className="page-card">
        <div className="card-header">
          <h2><i className="fas fa-calendar-week"></i> Weekly Schedule</h2>
        </div>
        <div className="card-body" style={{ padding: '0', overflow: 'auto' }}>
          <table style={{ 
            width: '100%', 
            borderCollapse: 'collapse',
            minWidth: '900px'
          }}>
            <thead>
              <tr style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <th style={{ 
                  padding: '16px 12px', 
                  textAlign: 'left',
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '14px',
                  position: 'sticky',
                  left: 0,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  zIndex: 2,
                  minWidth: '120px',
                  borderRight: '2px solid rgba(255,255,255,0.2)'
                }}>
                  Time
                </th>
                {days.map((day, index) => (
                  <th key={day} style={{ 
                    padding: '16px 12px', 
                    textAlign: 'center',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '14px',
                    borderLeft: index > 0 ? '1px solid rgba(255,255,255,0.1)' : 'none'
                  }}>
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timetableData.schedule.map((period, periodIndex) => (
                <tr key={periodIndex} style={{ 
                  background: periodIndex % 2 === 0 ? '#ffffff' : '#f9fafb',
                  transition: 'background 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#f3f4f6'}
                onMouseLeave={(e) => e.currentTarget.style.background = periodIndex % 2 === 0 ? '#ffffff' : '#f9fafb'}
                >
                  <td style={{ 
                    padding: '16px 12px',
                    fontWeight: 600,
                    fontSize: '13px',
                    color: 'var(--text-primary)',
                    borderRight: '2px solid var(--border-color)',
                    borderBottom: '1px solid var(--border-color)',
                    background: '#fafafa',
                    position: 'sticky',
                    left: 0,
                    zIndex: 1
                  }}>
                    <div style={{ fontWeight: 700, fontSize: '13px', marginBottom: '4px' }}>
                      {period.label}
                    </div>
                    <div style={{ fontSize: '11px', color: '#6b7280' }}>
                      {period.time}
                    </div>
                  </td>
                  {days.map((day, dayIndex) => {
                    const dayKey = day.toLowerCase();
                    const classInfo = period[dayKey];
                    const isBreak = classInfo?.isBreak;
                    const isEmpty = classInfo?.isEmpty;
                    const isActivity = classInfo?.isActivity;
                    const style = getSubjectStyle(classInfo?.subject);

                    return (
                      <td key={dayIndex} style={{ 
                        padding: '12px',
                        borderLeft: dayIndex > 0 ? '1px solid var(--border-color)' : 'none',
                        borderBottom: '1px solid var(--border-color)',
                        textAlign: 'center'
                      }}>
                        {isEmpty ? (
                          <div style={{
                            padding: '12px',
                            minHeight: '80px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#9ca3af',
                            fontSize: '12px',
                            fontStyle: 'italic'
                          }}>
                            -
                          </div>
                        ) : isBreak ? (
                          <div style={{
                            padding: '12px',
                            background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                            borderRadius: '8px',
                            color: 'white',
                            fontWeight: 700,
                            fontSize: '13px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px'
                          }}>
                            <i className="fas fa-coffee"></i>
                            Break
                          </div>
                        ) : (
                          <div style={{
                            padding: '12px',
                            background: style.bg,
                            border: `2px solid ${style.border}`,
                            borderRadius: '8px',
                            minHeight: '80px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            gap: '6px',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                            cursor: 'default'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = `0 4px 12px ${style.border}40`;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                          }}
                          >
                            <div style={{ 
                              fontWeight: 700, 
                              fontSize: '14px', 
                              color: style.text,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '6px'
                            }}>
                              {classInfo.subject}
                            </div>
                            <div style={{ 
                              fontSize: '12px', 
                              color: style.text, 
                              opacity: 0.8,
                              fontWeight: 500
                            }}>
                              {classInfo.teacher}
                            </div>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div className="page-card" style={{ marginTop: '24px' }}>
        <div className="card-header">
          <h2><i className="fas fa-info-circle"></i> Legend</h2>
        </div>
        <div className="card-body">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '16px'
          }}>
            {Object.entries(subjectColors).map(([subject, style]) => (
              <div key={subject} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: style.bg,
                  border: `2px solid ${style.border}`,
                  borderRadius: '6px',
                  flexShrink: 0
                }}></div>
                <span style={{ 
                  fontSize: '14px', 
                  fontWeight: 600, 
                  color: 'var(--text-primary)' 
                }}>
                  {subject}
                </span>
              </div>
            ))}
          </div>
          <div style={{ 
            marginTop: '20px', 
            padding: '16px', 
            background: '#fef3c7', 
            borderRadius: '8px',
            border: '1px solid #fbbf24',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <i className="fas fa-info-circle" style={{ color: '#f59e0b', fontSize: '20px' }}></i>
            <div>
              <p style={{ fontSize: '13px', color: '#92400e', fontWeight: 600, marginBottom: '4px' }}>
                Note: This timetable is managed by the school administration.
              </p>
              <p style={{ fontSize: '12px', color: '#92400e' }}>
                For any changes or queries, please contact the school office or your class teacher.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeTable;
