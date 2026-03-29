import React, { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import StatCard from '../components/StatCard';
import Notification from '../components/Notification';

/**
 * Homework Page Component
 * Displays homework assignments with filtering and completion tracking
 */
const Homework = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [notification, setNotification] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);

  // Initial homework data
  const [homeworkList, setHomeworkList] = useState([
    {
      id: 1,
      icon: 'fas fa-calculator',
      gradient: 'var(--info-gradient)',
      title: 'Math Worksheet - Counting',
      subject: 'Mathematics',
      assignedDate: 'Feb 24',
      dueDate: 'Tomorrow',
      description: 'Count and write numbers 1-20',
      status: 'pending',
      priority: 'high',
    },
    {
      id: 2,
      icon: 'fas fa-book-open',
      gradient: 'var(--success-gradient)',
      title: 'Read Alphabet Book',
      subject: 'English',
      assignedDate: 'Feb 23',
      dueDate: 'Feb 27',
      description: 'Read pages 1-10 and practice writing alphabets A-E',
      status: 'pending',
      priority: 'medium',
    },
    {
      id: 3,
      icon: 'fas fa-leaf',
      gradient: 'var(--primary-gradient)',
      title: 'EVS Drawing - My Family',
      subject: 'EVS',
      assignedDate: 'Feb 20',
      dueDate: 'Mar 2',
      description: 'Draw your family members and write their names',
      status: 'pending',
      priority: 'medium',
    },
    {
      id: 4,
      icon: 'fas fa-language',
      gradient: 'var(--warning-gradient)',
      title: 'Gujarati Writing Practice',
      subject: 'Gujarati',
      assignedDate: 'Feb 22',
      dueDate: 'Mar 5',
      description: 'Practice writing Gujarati letters ક થી ચ',
      status: 'pending',
      priority: 'low',
    },
    {
      id: 5,
      icon: 'fas fa-book-reader',
      gradient: 'var(--success-gradient)',
      title: 'Hindi Letter Practice',
      subject: 'Hindi',
      assignedDate: 'Feb 18',
      dueDate: 'Feb 24',
      description: 'Write Hindi letters अ to ज five times each',
      status: 'completed',
      priority: 'high',
    },
    {
      id: 6,
      icon: 'fas fa-calculator',
      gradient: 'var(--info-gradient)',
      title: 'Addition Practice',
      subject: 'Mathematics',
      assignedDate: 'Feb 19',
      dueDate: 'Feb 25',
      description: 'Solve problems 10-25 from textbook',
      status: 'completed',
      priority: 'medium',
    },
  ]);

  // Calculate stats
  const totalAssignments = homeworkList.length;
  const completedCount = homeworkList.filter((hw) => hw.status === 'completed').length;
  const pendingCount = homeworkList.filter((hw) => hw.status === 'pending').length;
  const dueTomorrow = homeworkList.filter(
    (hw) => hw.status === 'pending' && hw.dueDate === 'Tomorrow'
  ).length;

  // Filter homework based on active filter
  const getFilteredHomework = () => {
    if (activeFilter === 'all') return homeworkList;
    return homeworkList.filter((hw) => hw.status === activeFilter);
  };

  // Mark homework as completed
  const handleMarkAsCompleted = (homeworkId) => {
    setHomeworkList((prev) =>
      prev.map((hw) => (hw.id === homeworkId ? { ...hw, status: 'completed' } : hw))
    );
    setNotification({ message: 'Homework marked as completed!', type: 'success' });
  };

  // Download worksheet as PDF
  const handleDownload = (homeworkId) => {
    const homework = homeworkList.find(hw => hw.id === homeworkId);
    
    // Check if homework exists
    if (!homework) {
      setNotification({ 
        message: 'Worksheet not found!', 
        type: 'error' 
      });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    // Set loading state
    setDownloadingId(homeworkId);
    setNotification({ 
      message: 'Generating PDF worksheet...', 
      type: 'info' 
    });
    
    // Use setTimeout to allow UI to update
    setTimeout(() => {
      try {
        // Create new PDF document
        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const margin = 15;
        
        // Add decorative border
        doc.setDrawColor(41, 128, 185);
        doc.setLineWidth(0.5);
        doc.rect(margin - 5, margin - 5, pageWidth - 2 * (margin - 5), pageHeight - 2 * (margin - 5));
        
        // Add header
        doc.setFontSize(24);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(41, 128, 185);
        doc.text('HOMEWORK WORKSHEET', pageWidth / 2, 25, { align: 'center' });
        
        // Add school/class info
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 100, 100);
        doc.text('Class 1 - Primary School', pageWidth / 2, 33, { align: 'center' });
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, pageWidth / 2, 38, { align: 'center' });
        
        // Add horizontal line
        doc.setDrawColor(200, 200, 200);
        doc.setLineWidth(0.3);
        doc.line(margin, 42, pageWidth - margin, 42);
        
        // Student Information Section
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text('Student Information:', margin, 55);
        
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(11);
        doc.text(`Name: Ravi Patel`, margin, 63);
        doc.text(`Class: Class 1 - Section A`, margin, 70);
        doc.text(`Roll Number: 12345`, margin, 77);
        
        // Homework Details Section
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(41, 128, 185);
        doc.text('Assignment Details:', margin, 92);
        
        // Create details table
        autoTable(doc, {
          startY: 97,
          head: [['Field', 'Details']],
          body: [
            ['Title', homework.title],
            ['Subject', homework.subject],
            ['Assigned Date', homework.assignedDate + ', 2026'],
            ['Due Date', homework.dueDate === 'Tomorrow' ? 'Feb 26, 2026' : homework.dueDate + ', 2026'],
            ['Priority', homework.priority.toUpperCase()],
          ],
          theme: 'grid',
          headStyles: { 
            fillColor: [41, 128, 185], 
            fontSize: 11, 
            fontStyle: 'bold',
            halign: 'center'
          },
          styles: { fontSize: 10 },
          columnStyles: {
            0: { cellWidth: 50, fontStyle: 'bold', fillColor: [245, 245, 245] },
            1: { cellWidth: 120 }
          }
        });
        
        // Description/Instructions Section
        const finalY = doc.previousAutoTable.finalY || 140;
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(41, 128, 185);
        doc.text('Instructions:', margin, finalY + 15);
        
        // Add description with word wrap
        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(0, 0, 0);
        const descriptionLines = doc.splitTextToSize(homework.description, pageWidth - 2 * margin);
        doc.text(descriptionLines, margin, finalY + 23);
        
        // Work Area Section
        const workAreaY = finalY + 23 + (descriptionLines.length * 6) + 10;
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(41, 128, 185);
        doc.text('Work Area:', margin, workAreaY);
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'italic');
        doc.setTextColor(150, 150, 150);
        doc.text('Complete your homework below:', margin, workAreaY + 7);
        
        // Add lined area for work
        doc.setDrawColor(220, 220, 220);
        doc.setLineWidth(0.2);
        let lineY = workAreaY + 15;
        const maxLines = Math.floor((pageHeight - lineY - 25) / 8);
        
        for (let i = 0; i < Math.min(maxLines, 15); i++) {
          doc.line(margin, lineY, pageWidth - margin, lineY);
          lineY += 8;
        }
        
        // Add footer
        doc.setFontSize(8);
        doc.setFont('helvetica', 'italic');
        doc.setTextColor(100, 100, 100);
        doc.text(
          'Please submit completed homework to your class teacher',
          pageWidth / 2,
          pageHeight - 15,
          { align: 'center' }
        );
        
        doc.setFontSize(7);
        doc.text(
          `Worksheet ID: HW-${homework.id}-${Date.now()}`,
          pageWidth / 2,
          pageHeight - 10,
          { align: 'center' }
        );
        
        // Generate file name
        const fileName = `Homework_${homework.subject.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
        
        // Save the PDF
        doc.save(fileName);
        
        // Show success notification
        setNotification({
          message: 'Worksheet PDF downloaded successfully!',
          type: 'success',
        });
        setTimeout(() => setNotification(null), 3000);
        
      } catch (error) {
        console.error('Error generating PDF:', error);
        setNotification({
          message: 'Failed to download PDF. Please try again.',
          type: 'error',
        });
        setTimeout(() => setNotification(null), 3000);
      } finally {
        setDownloadingId(null);
      }
    }, 300);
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
          <h1><i className="fas fa-book"></i> Homework & Tasks</h1>
          <p>Track Ravi's homework and mark tasks as completed</p>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <StatCard
          type="info"
          icon="fas fa-tasks"
          title={totalAssignments.toString()}
          subtitle="Total Assignments"
        >
          This week
        </StatCard>

        <StatCard
          type="success"
          icon="fas fa-check-circle"
          title={completedCount.toString()}
          subtitle="Completed"
          progress={(completedCount / totalAssignments) * 100}
          progressLabel={`${Math.round((completedCount / totalAssignments) * 100)}% Complete`}
        />

        <StatCard
          type="warning"
          icon="fas fa-exclamation-circle"
          title={pendingCount.toString()}
          subtitle="Pending"
        >
          Need attention
        </StatCard>

        <StatCard
          type="primary"
          icon="fas fa-clock"
          title={dueTomorrow.toString()}
          subtitle="Due Tomorrow"
        >
          Urgent
        </StatCard>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        <button
          className={`filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All Tasks
        </button>
        <button
          className={`filter-tab ${activeFilter === 'pending' ? 'active' : ''}`}
          onClick={() => setActiveFilter('pending')}
        >
          Pending
        </button>
        <button
          className={`filter-tab ${activeFilter === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveFilter('completed')}
        >
          Completed
        </button>
      </div>

      {/* Homework List */}
      <div className="homework-container">
        {/* Pending Homework Section */}
        {(activeFilter === 'all' || activeFilter === 'pending') && (
          <div className="page-card list-card">
            <div className="card-header">
              <h2><i className="fas fa-hourglass-half"></i> Pending Homework</h2>
            </div>
            <div className="card-body">
              {getFilteredHomework()
                .filter((hw) => hw.status === 'pending')
                .map((homework) => (
                  <div className="list-item" key={homework.id}>
                    <div
                      className="list-item-icon"
                      style={{ background: homework.gradient }}
                    >
                      <i className={homework.icon}></i>
                    </div>
                    <div className="list-item-content">
                      <div className="list-item-header">
                        <div>
                          <h3 className="list-item-title">{homework.title}</h3>
                          <p className="list-item-subtitle">
                            {homework.subject} • Assigned: {homework.assignedDate}
                          </p>
                        </div>
                        <span
                          className={`list-item-badge ${
                            homework.dueDate === 'Tomorrow' ? 'badge-due-soon' : 'badge-upcoming'
                          }`}
                        >
                          Due {homework.dueDate}
                        </span>
                      </div>
                      <p
                        style={{
                          margin: '8px 0',
                          color: 'var(--text-secondary)',
                          fontSize: '14px',
                        }}
                      >
                        {homework.description}
                      </p>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                        <button
                          className="btn-secondary"
                          style={{ 
                            padding: '8px 16px', 
                            fontSize: '13px',
                            opacity: downloadingId === homework.id ? 0.6 : 1,
                            cursor: downloadingId === homework.id ? 'not-allowed' : 'pointer'
                          }}
                          onClick={() => handleDownload(homework.id)}
                          disabled={downloadingId === homework.id}
                        >
                          <i className={downloadingId === homework.id ? 'fas fa-spinner fa-spin' : 'fas fa-download'}></i> 
                          {downloadingId === homework.id ? 'Generating...' : 'Download Worksheet (PDF)'}
                        </button>
                        <button
                          className="btn-primary"
                          style={{ padding: '8px 16px', fontSize: '13px' }}
                          onClick={() => handleMarkAsCompleted(homework.id)}
                        >
                          <i className="fas fa-check"></i> Mark as Done
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Completed Homework Section */}
        {(activeFilter === 'all' || activeFilter === 'completed') && (
          <div className="page-card list-card">
            <div className="card-header">
              <h2><i className="fas fa-check-circle"></i> Completed Homework</h2>
            </div>
            <div className="card-body">
              {getFilteredHomework()
                .filter((hw) => hw.status === 'completed')
                .map((homework) => (
                  <div className="list-item completed-item" key={homework.id}>
                    <div
                      className="list-item-icon"
                      style={{ background: homework.gradient }}
                    >
                      <i className={homework.icon}></i>
                    </div>
                    <div className="list-item-content">
                      <div className="list-item-header">
                        <div>
                          <h3 className="list-item-title">{homework.title}</h3>
                          <p className="list-item-subtitle">
                            {homework.subject} • Assigned: {homework.assignedDate}
                          </p>
                        </div>
                        <span className="list-item-badge badge-completed">
                          <i className="fas fa-check"></i> Completed
                        </span>
                      </div>
                      <p
                        style={{
                          margin: '8px 0',
                          color: 'var(--text-secondary)',
                          fontSize: '14px',
                        }}
                      >
                        {homework.description}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Homework;
