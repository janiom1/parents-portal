import React, { useState } from 'react';
import Notification from '../components/Notification';

/**
 * Reports & Downloads Page Component
 * Displays downloadable academic reports, certificates, and receipts
 */
const Reports = () => {
  const [notification, setNotification] = useState(null);

  // Academic reports data
  const academicReports = [
    {
      id: 'report_q3_2026',
      title: 'Quarter 3 Report Card',
      description: 'Detailed academic performance and progress report for Jan-Mar 2026',
      date: 'Feb 2026',
      type: 'PDF',
      icon: 'file-alt',
      gradient: 'var(--primary-gradient)',
    },
    {
      id: 'report_q2_2026',
      title: 'Quarter 2 Report Card',
      description: 'Detailed academic performance and progress report for Oct-Dec 2025',
      date: 'Dec 2025',
      type: 'PDF',
      icon: 'file-alt',
      gradient: 'var(--success-gradient)',
    },
    {
      id: 'report_q1_2026',
      title: 'Quarter 1 Report Card',
      description: 'Detailed academic performance and progress report for Jul-Sep 2025',
      date: 'Sep 2025',
      type: 'PDF',
      icon: 'file-alt',
      gradient: 'var(--info-gradient)',
    },
    {
      id: 'annual_2025',
      title: 'Annual Report 2024-25',
      description: 'Complete academic year report with comprehensive analysis',
      date: 'Apr 2025',
      type: 'PDF',
      icon: 'file-chart-line',
      gradient: 'var(--warning-gradient)',
    },
  ];

  // Attendance reports data
  const attendanceReports = [
    {
      id: 'attendance_feb',
      title: 'February 2026 Attendance',
      description: 'Monthly attendance summary with leave details',
      meta: '92% Present',
      type: 'Excel',
      icon: 'calendar-alt',
      gradient: 'var(--primary-gradient)',
    },
    {
      id: 'attendance_jan',
      title: 'January 2026 Attendance',
      description: 'Monthly attendance summary with leave details',
      meta: '95% Present',
      type: 'Excel',
      icon: 'calendar-alt',
      gradient: 'var(--success-gradient)',
    },
    {
      id: 'attendance_semester',
      title: 'Semester Attendance Report',
      description: 'Complete semester attendance analysis and trends',
      meta: '93% Average',
      type: 'PDF',
      icon: 'chart-bar',
      gradient: 'var(--info-gradient)',
    },
  ];

  // Certificates & achievements data
  const certificates = [
    {
      id: 'cert_excellence',
      title: 'Academic Excellence Award',
      description: 'Certificate for outstanding academic performance',
      date: 'Feb 2026',
      type: 'PDF',
      icon: 'trophy',
      gradient: 'linear-gradient(135deg, #f5af19 0%, #f12711 100%)',
    },
    {
      id: 'cert_sports',
      title: 'Sports Day Participation',
      description: 'Certificate for active participation in sports events',
      date: 'Jan 2026',
      type: 'PDF',
      icon: 'medal',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      id: 'cert_reading',
      title: 'Reading Champion',
      description: 'Certificate for completing 50+ books challenge',
      date: 'Dec 2025',
      type: 'PDF',
      icon: 'book-reader',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
  ];

  // Fee receipts data
  const feeReceipts = [
    {
      receiptNo: '#RCP-2026-015',
      date: 'Jan 15, 2026',
      description: 'Term 2 Fees',
      amount: '₹18,000',
      mode: 'Credit Card',
    },
    {
      receiptNo: '#RCP-2025-087',
      date: 'Jul 10, 2025',
      description: 'Term 1 Fees',
      amount: '₹9,000',
      mode: 'Net Banking',
    },
    {
      receiptNo: '#RCP-2025-023',
      date: 'Apr 5, 2025',
      description: 'Admission & Registration',
      amount: '₹15,000',
      mode: 'UPI',
    },
  ];

  // Download report handler
  const downloadReport = (reportId) => {
    // Find the report in all categories
    let report = academicReports.find(r => r.id === reportId) ||
                 attendanceReports.find(r => r.id === reportId) ||
                 certificates.find(r => r.id === reportId);
    
    if (!report) {
      setNotification({
        message: 'Report not found',
        type: 'error',
      });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    // Create report content
    const reportContent = `
${report.title.toUpperCase()}
${'='.repeat(50)}

School Name: Primary School
Student Name: Ravi Patel
Class: 1
Roll Number: 12345

${'='.repeat(50)}

REPORT DETAILS:
${'-'.repeat(50)}

Title: ${report.title}
Description: ${report.description}
Issued Date: ${report.date || report.meta || 'N/A'}
Document Type: ${report.type}
Report ID: ${report.id}

${'-'.repeat(50)}

${report.id.includes('attendance') ? 
  'ATTENDANCE SUMMARY:\n' + report.meta + '\nAll attendance records are maintained as per school policy.\n' :
  report.id.includes('cert') ?
  'CERTIFICATE OF ACHIEVEMENT\n\nThis is to certify that the above-named student has earned this recognition\nthrough dedication and outstanding performance.\n' :
  'ACADEMIC PERFORMANCE SUMMARY:\n\nThis report contains comprehensive details about the student\'s academic\nperformance, progress, and areas of improvement during the assessment period.\n'
}
${'='.repeat(50)}

Generated on: ${new Date().toLocaleString()}

Note: This is an official document. Please keep for your records.
    `.trim();

    // Create and download text file
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${report.title.replace(/\s+/g, '_')}_${new Date().getTime()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setNotification({
      message: `${report.title} downloaded successfully!`,
      type: 'success',
    });
    setTimeout(() => setNotification(null), 3000);
  };

  // Download receipt handler
  const downloadReceipt = (receiptNo) => {
    // Find the receipt
    const receipt = feeReceipts.find(r => r.receiptNo === receiptNo);
    
    if (!receipt) {
      setNotification({
        message: 'Receipt not found',
        type: 'error',
      });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    // Create receipt content
    const receiptContent = `
PAYMENT RECEIPT
${'='.repeat(50)}

School Name: Primary School
Student Name: Ravi Patel
Class: 1
Roll Number: 12345

${'='.repeat(50)}

RECEIPT DETAILS:
${'-'.repeat(50)}

Receipt Number: ${receipt.receiptNo}
Payment Date: ${receipt.date}
Description: ${receipt.description}
Amount Paid: ${receipt.amount}
Payment Mode: ${receipt.mode}
Transaction Status: SUCCESS

${'-'.repeat(50)}

TRANSACTION INFORMATION:
Transaction ID: TXN${Date.now()}
Processed By: Payment Gateway
Bank Reference: BNK${Date.now()}

${'='.repeat(50)}

Thank you for your payment!

Generated on: ${new Date().toLocaleString()}

Note: This is a computer-generated receipt. No signature required.
    `.trim();

    // Create and download text file
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Receipt_${receipt.receiptNo.replace('#', '').replace(/\s+/g, '_')}_${new Date().getTime()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setNotification({
      message: 'Receipt downloaded successfully!',
      type: 'success',
    });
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
          <h1><i className="fas fa-download"></i> Reports & Downloads</h1>
          <p>Access and download Ravi's academic reports and certificates</p>
        </div>
      </div>

      {/* Academic Reports */}
      <div className="page-card" style={{ marginBottom: '24px' }}>
        <div className="card-header">
          <h2><i className="fas fa-file-pdf"></i> Academic Reports</h2>
        </div>
        <div className="card-body">
          <div className="report-grid">
            {academicReports.map((report, index) => (
              <div
                key={index}
                className="report-card"
                onClick={() => downloadReport(report.id)}
              >
                <div className="report-card-icon" style={{ background: report.gradient }}>
                  <i className={`fas fa-${report.icon}`}></i>
                </div>
                <h3>{report.title}</h3>
                <p>{report.description}</p>
                <div className="report-meta">
                  <span><i className="fas fa-calendar"></i> {report.date}</span>
                  <span>
                    <i className={`fas fa-file-${report.type.toLowerCase()}`}></i> {report.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Attendance Reports */}
      <div className="page-card" style={{ marginBottom: '24px' }}>
        <div className="card-header">
          <h2><i className="fas fa-calendar-check"></i> Attendance Reports</h2>
        </div>
        <div className="card-body">
          <div className="report-grid">
            {attendanceReports.map((report, index) => (
              <div
                key={index}
                className="report-card"
                onClick={() => downloadReport(report.id)}
              >
                <div className="report-card-icon" style={{ background: report.gradient }}>
                  <i className={`fas fa-${report.icon}`}></i>
                </div>
                <h3>{report.title}</h3>
                <p>{report.description}</p>
                <div className="report-meta">
                  <span>{report.meta}</span>
                  <span>
                    <i className={`fas fa-file-${report.type.toLowerCase()}`}></i> {report.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificates & Achievements */}
      <div className="page-card" style={{ marginBottom: '24px' }}>
        <div className="card-header">
          <h2><i className="fas fa-award"></i> Certificates & Achievements</h2>
        </div>
        <div className="card-body">
          <div className="report-grid">
            {certificates.map((cert, index) => (
              <div
                key={index}
                className="report-card"
                onClick={() => downloadReport(cert.id)}
              >
                <div className="report-card-icon" style={{ background: cert.gradient }}>
                  <i className={`fas fa-${cert.icon}`}></i>
                </div>
                <h3>{cert.title}</h3>
                <p>{cert.description}</p>
                <div className="report-meta">
                  <span><i className="fas fa-calendar"></i> {cert.date}</span>
                  <span>
                    <i className={`fas fa-file-${cert.type.toLowerCase()}`}></i> {cert.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fee Receipts */}
      <div className="page-card">
        <div className="card-header">
          <h2><i className="fas fa-receipt"></i> Fee Payment Receipts</h2>
        </div>
        <div className="card-body" style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Receipt No.</th>
                <th>Payment Date</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Payment Mode</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {feeReceipts.map((receipt, index) => (
                <tr key={index}>
                  <td><strong>{receipt.receiptNo}</strong></td>
                  <td>{receipt.date}</td>
                  <td>{receipt.description}</td>
                  <td style={{ color: 'var(--success-color)', fontWeight: 600 }}>
                    {receipt.amount}
                  </td>
                  <td>{receipt.mode}</td>
                  <td>
                    <button
                      className="btn-icon"
                      onClick={() => downloadReceipt(receipt.receiptNo)}
                    >
                      <i className="fas fa-download"></i>
                    </button>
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

export default Reports;
