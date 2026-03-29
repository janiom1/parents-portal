import React, { useState } from 'react';
import StatCard from '../components/StatCard';
import Notification from '../components/Notification';

/**
 * Exams & Results Page Component
 * Displays exam schedule, results, and downloadable reports
 */
const Exams = () => {
  const [notification, setNotification] = useState(null);

  // Upcoming exams schedule
  const upcomingExams = [
    {
      day: '28',
      month: 'FEB',
      title: 'Mathematics Unit Test',
      time: '10:00 AM - 11:00 AM',
      syllabus: 'Numbers 1-20, Basic Addition',
    },
    {
      day: '05',
      month: 'MAR',
      title: 'English Test',
      time: '9:00 AM - 10:00 AM',
      syllabus: 'Alphabets, Simple Words',
    },
    {
      day: '12',
      month: 'MAR',
      title: 'EVS Test',
      time: '11:00 AM - 12:00 PM',
      syllabus: 'My Family, My Home',
    },
  ];

  // Latest results summary
  const latestResults = [
    { subject: 'English', icon: 'book', score: '95/100', grade: 'excellent' },
    { subject: 'Mathematics', icon: 'calculator', score: '92/100', grade: 'excellent' },
    { subject: 'EVS', icon: 'leaf', score: '88/100', grade: 'excellent' },
    { subject: 'Gujarati', icon: 'language', score: '85/100', grade: 'good' },
    { subject: 'Hindi', icon: 'book-reader', score: '90/100', grade: 'excellent' },
  ];

  // Detailed results table
  const detailedResults = [
    {
      subject: 'English',
      examType: 'Unit Test 2',
      date: 'Feb 15, 2026',
      marksObtained: 95,
      totalMarks: 100,
      grade: 'A+',
      gradeClass: 'grade-a',
      examId: 'eng_ut2',
    },
    {
      subject: 'Mathematics',
      examType: 'Unit Test 2',
      date: 'Feb 12, 2026',
      marksObtained: 92,
      totalMarks: 100,
      grade: 'A+',
      gradeClass: 'grade-a',
      examId: 'math_ut2',
    },
    {
      subject: 'EVS',
      examType: 'Unit Test 2',
      date: 'Feb 10, 2026',
      marksObtained: 88,
      totalMarks: 100,
      grade: 'A',
      gradeClass: 'grade-b',
      examId: 'evs_ut2',
    },
    {
      subject: 'Gujarati',
      examType: 'Unit Test 2',
      date: 'Feb 8, 2026',
      marksObtained: 85,
      totalMarks: 100,
      grade: 'A',
      gradeClass: 'grade-b',
      examId: 'gu_ut2',
    },
    {
      subject: 'Hindi',
      examType: 'Unit Test 2',
      date: 'Feb 5, 2026',
      marksObtained: 90,
      totalMarks: 100,
      grade: 'A+',
      gradeClass: 'grade-a',
      examId: 'hi_ut2',
    },
  ];

  // Download all results handler
  const downloadAllResults = () => {
    // Create report card content
    const reportContent = `
REPORT CARD - Class 1
Student: Ravi Patel
Roll Number: 12345
Academic Year: 2025-2026
${'='.repeat(50)}

EXAM RESULTS:
${'-'.repeat(50)}

${detailedResults.map(result => `
Subject: ${result.subject}
Exam Type: ${result.examType}
Date: ${result.date}
Marks: ${result.marksObtained}/${result.totalMarks}
Grade: ${result.grade}
${'-'.repeat(50)}`).join('\n')}

OVERALL PERFORMANCE:
Total Marks: ${detailedResults.reduce((sum, r) => sum + r.marksObtained, 0)}/${detailedResults.reduce((sum, r) => sum + r.totalMarks, 0)}
Average: ${(detailedResults.reduce((sum, r) => sum + r.marksObtained, 0) / detailedResults.length).toFixed(2)}%

Generated on: ${new Date().toLocaleDateString()}
    `.trim();

    // Create and download text file
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Report_Card_Class1_${new Date().getTime()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setNotification({
      message: 'Report card downloaded successfully!',
      type: 'success',
    });
    setTimeout(() => setNotification(null), 3000);
  };

  // Download individual result handler
  const downloadResult = (examId) => {
    setNotification({
      message: 'Downloading result PDF...',
      type: 'success',
    });
    console.log(`Downloading result: ${examId}`);
    setTimeout(() => setNotification(null), 3000);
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
          <h1><i className="fas fa-file-alt"></i> Exams & Results</h1>
          <p>View Ravi's exam schedule and academic results</p>
        </div>
        <button className="btn-primary" onClick={downloadAllResults}>
          <i className="fas fa-download"></i> Download Report Card
        </button>
      </div>

      {/* Performance Stats */}
      <div className="stats-grid">
        <StatCard
          type="success"
          icon="fas fa-tasks"
          title="88.5%"
          subtitle="Overall Performance"
          badge="This semester"
        />
        <StatCard
          type="primary"
          icon="fas fa-trophy"
          title="Rank 3"
          subtitle="Class Rank"
          badge="Out of 45 students"
        />
        <StatCard
          type="info"
          icon="fas fa-medal"
          title="A Grade"
          subtitle="Grade Average"
          badge="Excellent performance"
        />
        <StatCard
          type="warning"
          icon="fas fa-calendar"
          title="3"
          subtitle="Upcoming Exams"
          badge="This month"
        />
      </div>

      {/* Main Content Grid */}
      <div className="page-grid">
        {/* Upcoming Exams */}
        <div className="page-card">
          <div className="card-header">
            <h2><i className="fas fa-calendar-alt"></i> Upcoming Exams</h2>
          </div>
          <div className="card-body">
            <div className="exam-schedule">
              {upcomingExams.map((exam, index) => (
                <div key={index} className="exam-schedule-item">
                  <div className="exam-schedule-date">
                    <span className="day">{exam.day}</span>
                    <span className="month">{exam.month}</span>
                  </div>
                  <div className="exam-schedule-details">
                    <h4>{exam.title}</h4>
                    <p><i className="fas fa-clock"></i> {exam.time}</p>
                    <p><i className="fas fa-bookmark"></i> {exam.syllabus}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Results */}
        <div className="page-card">
          <div className="card-header">
            <h2><i className="fas fa-chart-bar"></i> Latest Results</h2>
          </div>
          <div className="card-body">
            <div className="result-summary">
              {latestResults.map((result, index) => (
                <div key={index} className={`result-item ${result.grade}`}>
                  <div className="result-subject">
                    <i className={`fas fa-${result.icon}`}></i>
                    <span>{result.subject}</span>
                  </div>
                  <div className="result-score">{result.score}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Results Table */}
      <div className="page-card" style={{ marginTop: '24px' }}>
        <div className="card-header">
          <h2><i className="fas fa-table"></i> Detailed Examination Results</h2>
        </div>
        <div className="card-body" style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Exam Type</th>
                <th>Date</th>
                <th>Marks Obtained</th>
                <th>Total Marks</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {detailedResults.map((result, index) => (
                <tr key={index}>
                  <td><strong>{result.subject}</strong></td>
                  <td>{result.examType}</td>
                  <td>{result.date}</td>
                  <td>{result.marksObtained}</td>
                  <td>{result.totalMarks}</td>
                  <td>
                    <span className={`grade-badge ${result.gradeClass}`}>
                      {result.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Exams;
