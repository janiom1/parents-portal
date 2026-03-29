import React, { useState } from 'react';
import StatCard from '../components/StatCard';
import Notification from '../components/Notification';

/**
 * Fees & Payments Page Component
 * Displays fee structure, pending payments, and payment history with modal
 */
const Fees = () => {
  const [notification, setNotification] = useState(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [paymentId, setPaymentId] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');

  // Payment history data
  const paymentHistory = [
    {
      title: 'Term 2 Fees',
      date: 'Paid on Jan 15, 2026',
      amount: '₹18,000',
      receiptId: 'term2',
    },
    {
      title: 'Admission & Registration',
      date: 'Paid on Apr 5, 2025',
      amount: '₹15,000',
      receiptId: 'admission',
    },
    {
      title: 'Term 1 Fees',
      date: 'Paid on Jul 10, 2025',
      amount: '₹9,000',
      receiptId: 'term1',
    },
  ];

  // Fee structure table data
  const feeStructure = [
    {
      type: 'Tuition Fees',
      term1: '₹6,000',
      term2: '₹6,000',
      term3: '₹6,000',
      total: '₹18,000',
      status: 'partial',
      statusText: 'Partial',
    },
    {
      type: 'Books & Materials',
      term1: '₹2,000',
      term2: '₹1,500',
      term3: '₹1,500',
      total: '₹5,000',
      status: 'partial',
      statusText: 'Partial',
    },
    {
      type: 'Activity Fees',
      term1: '₹1,000',
      term2: '₹1,000',
      term3: '₹1,000',
      total: '₹3,000',
      status: 'partial',
      statusText: 'Partial',
    },
    {
      type: 'Admission Fee',
      term1: '₹15,000',
      term2: '-',
      term3: '-',
      total: '₹15,000',
      status: 'paid',
      statusText: 'Paid',
    },
    {
      type: 'Exam Fees',
      term1: '₹1,500',
      term2: '₹6,000',
      term3: '-',
      total: '₹7,500',
      status: 'paid',
      statusText: 'Paid',
    },
    {
      type: 'Transport',
      term1: '-',
      term2: '-',
      term3: '-',
      total: '-',
      status: 'na',
      statusText: 'N/A',
    },
  ];

  // Initiate payment handler
  const initiatePayment = (amount, id) => {
    setPaymentAmount(amount);
    setPaymentId(id);
    setIsPaymentModalOpen(true);
    setSelectedPaymentMethod('');
  };

  // Close payment modal
  const closePaymentModal = () => {
    setIsPaymentModalOpen(false);
    setSelectedPaymentMethod('');
  };

  // Select payment method handler
  const selectPaymentMethod = (method) => {
    setSelectedPaymentMethod(method);
  };

  // Process payment handler
  const processPayment = () => {
    if (!selectedPaymentMethod) {
      setNotification({
        message: 'Please select a payment method',
        type: 'error',
      });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    setNotification({
      message: 'Processing payment...',
      type: 'success',
    });
    console.log(`Processing payment of ₹${paymentAmount} via ${selectedPaymentMethod}`);
    setTimeout(() => {
      closePaymentModal();
      setNotification({
        message: 'Payment successful!',
        type: 'success',
      });
      setTimeout(() => setNotification(null), 3000);
    }, 1500);
  };

  // Download receipt handler
  const downloadReceipt = (receiptId) => {
    // Find the payment in history
    const payment = paymentHistory.find(p => p.receiptId === receiptId);
    
    if (!payment) {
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

PAYMENT DETAILS:
${'-'.repeat(50)}

Description: ${payment.title}
Amount Paid: ${payment.amount}
Payment Date: ${payment.date}
Receipt ID: ${payment.receiptId.toUpperCase()}
Transaction Status: SUCCESS

${'-'.repeat(50)}

Payment Method: Online Transfer
Transaction ID: TXN${Date.now()}

${'='.repeat(50)}

Thank you for your payment!

Generated on: ${new Date().toLocaleString()}
    `.trim();

    // Create and download text file
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Receipt_${payment.receiptId}_${new Date().getTime()}.txt`;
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
          <h1><i className="fas fa-credit-card"></i> Fees & Payments</h1>
          <p>Manage Ravi's school fees and payment history</p>
        </div>
      </div>

      {/* Payment Stats */}
      <div className="stats-grid">
        <StatCard
          type="warning"
          icon="fas fa-exclamation-circle"
          title="₹8,500"
          subtitle="Pending Amount"
          badge="Due by Mar 10"
        />
        <StatCard
          type="success"
          icon="fas fa-check-circle"
          title="₹42,000"
          subtitle="Total Paid"
          badge="This academic year"
        />
        <StatCard
          type="info"
          icon="fas fa-receipt"
          title="₹50,500"
          subtitle="Total Fees"
          badge="Annual fees"
        />
        <StatCard
          type="primary"
          icon="fas fa-calendar"
          title="1 Pending"
          subtitle="Installments"
          badge="Out of 3 total"
        />
      </div>

      {/* Main Content Grid */}
      <div className="page-grid">
        {/* Pending Payments */}
        <div className="page-card">
          <div className="card-header">
            <h2><i className="fas fa-clock"></i> Pending Payments</h2>
          </div>
          <div className="card-body">
            <div className="fee-item pending">
              <div className="fee-header">
                <div>
                  <h4>Term 3 Fees</h4>
                  <p>Quarter 3 (Jan - Mar 2026)</p>
                </div>
                <div className="fee-amount">₹8,500</div>
              </div>
              <div className="fee-details">
                <div className="fee-breakdown">
                  <span>Tuition Fees: ₹6,000</span>
                  <span>Books & Materials: ₹1,500</span>
                  <span>Activity Fees: ₹1,000</span>
                </div>
                <div className="fee-due">
                  <i className="fas fa-calendar-alt"></i>
                  Due Date: March 10, 2026
                </div>
              </div>
              <button
                className="btn-primary btn-block"
                onClick={() => initiatePayment(8500, 'term3')}
              >
                <i className="fas fa-credit-card"></i> Pay Now
              </button>
            </div>
          </div>
        </div>

        {/* Payment History */}
        <div className="page-card">
          <div className="card-header">
            <h2><i className="fas fa-history"></i> Payment History</h2>
          </div>
          <div className="card-body">
            <div className="payment-history">
              {paymentHistory.map((payment, index) => (
                <div key={index} className="payment-item paid">
                  <div className="payment-icon">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <div className="payment-details">
                    <h4>{payment.title}</h4>
                    <p>{payment.date}</p>
                  </div>
                  <div className="payment-amount-section">
                    <div className="payment-amount">{payment.amount}</div>
                    <button
                      className="btn-icon"
                      onClick={() => downloadReceipt(payment.receiptId)}
                    >
                      <i className="fas fa-download"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fee Structure */}
      <div className="page-card" style={{ marginTop: '24px' }}>
        <div className="card-header">
          <h2><i className="fas fa-list-alt"></i> Annual Fee Structure</h2>
        </div>
        <div className="card-body" style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Fee Type</th>
                <th>Term 1</th>
                <th>Term 2</th>
                <th>Term 3</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {feeStructure.map((fee, index) => (
                <tr key={index}>
                  <td><strong>{fee.type}</strong></td>
                  <td>{fee.term1}</td>
                  <td>{fee.term2}</td>
                  <td>{fee.term3}</td>
                  <td>{fee.total}</td>
                  <td>
                    <span className={`status-badge ${fee.status}`}>
                      {fee.statusText}
                    </span>
                  </td>
                </tr>
              ))}
              <tr style={{ background: 'var(--bg-primary)', fontWeight: 700 }}>
                <td><strong>TOTAL</strong></td>
                <td>₹25,500</td>
                <td>₹14,500</td>
                <td>₹8,500</td>
                <td>₹50,500</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Modal */}
      {isPaymentModalOpen && (
        <div className="modal" style={{ display: 'block' }}>
          <div className="modal-content">
            <div className="modal-header">
              <h2><i className="fas fa-credit-card"></i> Make Payment</h2>
              <button className="modal-close" onClick={closePaymentModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div style={{ padding: '24px' }}>
              <div className="payment-summary">
                <div className="summary-row">
                  <span>Amount to Pay:</span>
                  <span
                    style={{
                      fontSize: '24px',
                      fontWeight: 700,
                      color: 'var(--primary-color)',
                    }}
                  >
                    ₹{paymentAmount}
                  </span>
                </div>
              </div>

              <div style={{ margin: '24px 0' }}>
                <h3 style={{ marginBottom: '16px', fontSize: '16px' }}>
                  Select Payment Method
                </h3>
                <div className="payment-method">
                  <div
                    className={`payment-option ${
                      selectedPaymentMethod === 'card' ? 'selected' : ''
                    }`}
                    onClick={() => selectPaymentMethod('card')}
                  >
                    <i className="fas fa-credit-card"></i>
                    <h4>Credit/Debit Card</h4>
                  </div>
                  <div
                    className={`payment-option ${
                      selectedPaymentMethod === 'upi' ? 'selected' : ''
                    }`}
                    onClick={() => selectPaymentMethod('upi')}
                  >
                    <i className="fas fa-mobile-alt"></i>
                    <h4>UPI</h4>
                  </div>
                  <div
                    className={`payment-option ${
                      selectedPaymentMethod === 'netbanking' ? 'selected' : ''
                    }`}
                    onClick={() => selectPaymentMethod('netbanking')}
                  >
                    <i className="fas fa-university"></i>
                    <h4>Net Banking</h4>
                  </div>
                </div>
              </div>

              <div className="form-actions" style={{ borderTop: 'none', paddingTop: 0 }}>
                <button type="button" className="btn-secondary" onClick={closePaymentModal}>
                  Cancel
                </button>
                <button type="button" className="btn-primary" onClick={processPayment}>
                  Proceed to Pay
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Fees;
