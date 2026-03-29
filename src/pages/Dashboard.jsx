import React, { useState } from 'react';
import StatCard from '../components/StatCard';
import DashboardCard from '../components/DashboardCard';
import Notification from '../components/Notification';

/**
 * Dashboard Page Component
 * Main landing page showing student overview, progress, homework, exams, and announcements
 */
const Dashboard = () => {
  const [notification, setNotification] = useState(null);

  // Attendance data (same as in Attendance page)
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

  // Student's absence dates (from Attendance page)
  const studentAbsences = [
    '2026-02-26', // Sick leave
  ];

  // Approved leave dates from leave requests
  const leaveRequests = [
    { dates: 'March 5-6, 2026', status: 'Pending' },
    { dates: 'February 19, 2026', status: 'Approved' },
    { dates: 'February 11, 2026', status: 'Approved' },
  ];

  // Month names for parsing leave dates
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  // Get approved leave dates
  const getApprovedLeaveDates = () => {
    const leaveDates = [];
    leaveRequests.forEach(leave => {
      if (leave.status === 'Approved') {
        const dateMatch = leave.dates.match(/(\w+)\s+(\d+)(?:-(\d+))?,\s+(\d+)/);
        if (dateMatch) {
          const monthName = dateMatch[1];
          const startDay = parseInt(dateMatch[2]);
          const endDay = dateMatch[3] ? parseInt(dateMatch[3]) : startDay;
          const year = parseInt(dateMatch[4]);
          const monthIndex = monthNames.findIndex(m => m === monthName);
          if (monthIndex !== -1) {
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

  // Check if a date is a holiday (including Sundays)
  const isHoliday = (dateStr) => {
    const date = new Date(dateStr);
    const dayOfWeek = date.getDay();
    return dayOfWeek === 0 || holidays2026.some(holiday => holiday.date === dateStr);
  };

  // Calculate attendance streak (resets to 0 on any absence)
  const calculateAttendanceStreak = () => {
    const today = new Date();
    const approvedLeaveDates = getApprovedLeaveDates();
    let streak = 0;

    // Go backwards from today, counting consecutive present days
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateStr = checkDate.toISOString().split('T')[0];

      // Stop if we've gone too far back (before school year started)
      if (checkDate < new Date('2026-01-01')) break;

      // Skip if it's in the future
      if (checkDate > today) continue;

      // Skip holidays and Sundays (they don't break or continue the streak)
      if (isHoliday(dateStr)) continue;

      // Check if student was absent
      if (studentAbsences.includes(dateStr) || approvedLeaveDates.includes(dateStr)) {
        // Found an absence - stop counting
        break;
      }

      // Student was present - increment streak
      streak++;
    }

    return streak;
  };

  // Calculate attendance stats
  const calculateAttendanceStats = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();
    
    let totalDays = 0;
    let presentDays = 0;
    let absentDays = 0;
    const approvedLeaveDates = getApprovedLeaveDates();
    
    // Calculate for current month up to today
    const today = currentDate.getDate();
    
    for (let day = 1; day <= today; day++) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      
      if (isHoliday(dateStr)) {
        // Skip holidays - they don't count as working days
        continue;
      }
      
      if (studentAbsences.includes(dateStr) || approvedLeaveDates.includes(dateStr)) {
        absentDays++;
        totalDays++;
      } else {
        presentDays++;
        totalDays++;
      }
    }
    
    const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;
    
    return {
      attendanceRate,
      presentDays,
      absentDays,
    };
  };

  const attendanceStats = calculateAttendanceStats();
  const attendanceStreak = calculateAttendanceStreak();

  // Student data (in a real app, this would come from API/context)
  const studentData = {
    name: 'Ravi',
    parents: 'Mr. & Mrs. Johnson',
    streak: attendanceStreak, // Calculated from actual attendance data
    homeworkCompleted: 8,
    homeworkTotal: 12,
    attendanceRate: attendanceStats.attendanceRate,
    presentDays: attendanceStats.presentDays,
    absentDays: attendanceStats.absentDays,
  };

  // Learning progress data
  const learningProgress = [
    { subject: 'English', percentage: 92, gradient: 'linear-gradient(90deg, #f093fb 0%, #f5576c 100%)' },
    { subject: 'Mathematics', percentage: 85, gradient: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)' },
    { subject: 'EVS', percentage: 88, gradient: 'linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)' },
    { subject: 'Gujarati', percentage: 80, gradient: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)' },
    { subject: 'Hindi', percentage: 78, gradient: 'linear-gradient(90deg, #fa709a 0%, #fee140 100%)' },
  ];

  // Upcoming exams data
  const upcomingExams = [
    { day: '28', month: 'Feb', title: 'Mathematics Unit Test', details: 'Numbers & Counting | 10:00 AM' },
    { day: '05', month: 'Mar', title: 'English Test', details: 'Alphabets & Words | 9:00 AM' },
    { day: '12', month: 'Mar', title: 'EVS Test', details: 'My Family & Home | 11:00 AM' },
  ];

  // Pending homework data
  const [pendingHomework, setPendingHomework] = useState([
    { id: 1, icon: 'fas fa-calculator', title: 'Math Worksheet - Counting', dueDate: 'Tomorrow', completed: false },
    { id: 2, icon: 'fas fa-book-open', title: 'Read Alphabets Book', dueDate: 'Feb 27', completed: false },
    { id: 3, icon: 'fas fa-leaf', title: 'EVS Drawing', dueDate: 'Mar 2', completed: false },
  ]);

  // Announcements data
  const announcements = [
    {
      badge: 'important',
      icon: 'fas fa-exclamation-circle',
      title: 'Parent-Teacher Meeting',
      description: 'Scheduled for March 15, 2026',
      time: '2 days ago',
    },
    {
      badge: 'info',
      icon: 'fas fa-info-circle',
      title: 'Sports Day Event',
      description: 'Annual sports day on March 20',
      time: '5 days ago',
    },
    {
      badge: 'success',
      icon: 'fas fa-check-circle',
      title: 'Holiday Notice',
      description: 'School closed on March 8 for festival',
      time: '1 week ago',
    },
  ];

  // Mark homework as done
  const handleMarkHomeworkDone = (homeworkId) => {
    const confirmed = window.confirm('Mark this homework as completed?');
    if (confirmed) {
      setPendingHomework((prev) =>
        prev.map((hw) => (hw.id === homeworkId ? { ...hw, completed: true } : hw))
      );
      setNotification({ message: 'Homework marked as completed!', type: 'success' });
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

      {/* Welcome Section */}
      <section className="welcome-section">
        <div className="welcome-card">
          <div className="welcome-content">
            <h1>Welcome back, {studentData.parents}!</h1>
            <p>Here's an overview of {studentData.name}'s academic progress</p>
          </div>
          <div className="welcome-illustration">
            <i className="fas fa-hands-holding-child"></i>
          </div>
        </div>
      </section>

      {/* Child Status Cards */}
      <section className="stats-grid">
        <StatCard
          type="success"
          icon="fas fa-fire"
          title={`${studentData.streak} Days`}
          subtitle="Attendance Streak"
          badge="Keep it up!"
        />

        <StatCard
          type="info"
          icon="fas fa-tasks"
          title={`${studentData.homeworkCompleted} / ${studentData.homeworkTotal}`}
          subtitle="Homework Completed"
          progress={(studentData.homeworkCompleted / studentData.homeworkTotal) * 100}
          progressLabel={`${Math.round((studentData.homeworkCompleted / studentData.homeworkTotal) * 100)}% Complete`}
        />

        <StatCard
          type="warning"
          icon="fas fa-calendar-check"
          title={`${studentData.attendanceRate}%`}
          subtitle="Attendance Rate"
          details={[
            `Present: ${studentData.presentDays} days`,
            `Absent: ${studentData.absentDays} days`,
          ]}
        />
      </section>

      {/* Main Dashboard Content */}
      <div className="dashboard-grid">
        {/* Learning Progress */}
        <DashboardCard
          title="Learning Progress"
          icon="fas fa-chart-line"
          viewAllLink="/learning-progress"
          className="large"
        >
          {learningProgress.map((subject, index) => (
            <div className="progress-item" key={index}>
              <div className="progress-header">
                <span className="subject">{subject.subject}</span>
                <span className="percentage">{subject.percentage}%</span>
              </div>
              <div className="progress-bar large">
                <div
                  className="progress-fill"
                  style={{ width: `${subject.percentage}%`, background: subject.gradient }}
                ></div>
              </div>
            </div>
          ))}
        </DashboardCard>

        {/* Upcoming Exams */}
        <DashboardCard
          title="Upcoming Exams"
          icon="fas fa-file-alt"
          viewAllLink="/exams"
        >
          {upcomingExams.map((exam, index) => (
            <div className="exam-item" key={index}>
              <div className="exam-date">
                <span className="day">{exam.day}</span>
                <span className="month">{exam.month}</span>
              </div>
              <div className="exam-details">
                <h4>{exam.title}</h4>
                <p>{exam.details}</p>
              </div>
            </div>
          ))}
        </DashboardCard>

        {/* Pending Homework */}
        <DashboardCard
          title="Pending Homework"
          icon="fas fa-book"
          viewAllLink="/homework"
        >
          {pendingHomework.map((homework) => (
            <div
              className={`homework-item pending ${homework.completed ? 'completed' : ''}`}
              key={homework.id}
              style={homework.completed ? { opacity: 0.6, textDecoration: 'line-through' } : {}}
            >
              <div className="homework-icon">
                <i className={homework.icon}></i>
              </div>
              <div className="homework-details">
                <h4>{homework.title}</h4>
                <p>Due: {homework.dueDate}</p>
              </div>
              {!homework.completed && (
                <button
                  className="btn-mark-done"
                  onClick={() => handleMarkHomeworkDone(homework.id)}
                >
                  <i className="fas fa-check"></i>
                </button>
              )}
            </div>
          ))}
        </DashboardCard>

        {/* Announcements */}
        <DashboardCard
          title="Recent Announcements"
          icon="fas fa-bullhorn"
          viewAllLink="/announcements"
        >
          {announcements.map((announcement, index) => (
            <div className="announcement-item" key={index}>
              <div className={`announcement-badge ${announcement.badge}`}>
                <i className={announcement.icon}></i>
              </div>
              <div className="announcement-content">
                <h4>{announcement.title}</h4>
                <p>{announcement.description}</p>
                <span className="time">{announcement.time}</span>
              </div>
            </div>
          ))}
        </DashboardCard>
      </div>
    </div>
  );
};

export default Dashboard;
