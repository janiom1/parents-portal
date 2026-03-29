import React, { useState } from 'react';

/**
 * Child Overview Page Component
 * Displays detailed student profile and parent information with photo upload
 */
const ChildOverview = () => {
  // State for uploaded photo
  const [uploadedPhoto, setUploadedPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  // Handle photo upload
  const handlePhotoUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setUploadedPhoto(file);
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select a valid image file');
    }
  };

  // Student profile data
  const studentProfile = {
    name: 'Jacob Johnson',
    studentId: 'STU-2025-1234',
    class: 'Class 1 - Section A',
    rollNumber: '15',
    dateOfBirth: 'May 12, 2015',
    bloodGroup: 'O+',
    admissionDate: 'April 1, 2025',
    academicYear: '2025-2026',
  };

  // Parent information
  const parentInfo = {
    father: {
      name: 'Mr. David Johnson',
      phone: '+1 (555) 123-4567',
      email: 'david.johnson@email.com',
      occupation: 'Software Engineer',
    },
    mother: {
      name: 'Mrs. Sarah Johnson',
      phone: '+1 (555) 987-6543',
      email: 'sarah.johnson@email.com',
      occupation: 'Teacher',
    },
  };

  return (
    <div className="content-wrapper">
      {/* Page Header - Enhanced */}
      <div className="page-header" style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: 700,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '8px'
          }}>
            <i className="fas fa-user-graduate" style={{ marginRight: '12px' }}></i>
            Child Overview
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
            Ravi's profile and academic information
          </p>
        </div>
      </div>

      {/* Profile Card - Enhanced with gradient background */}
      <div 
        className="page-card" 
        style={{ 
          marginBottom: '32px',
          borderRadius: '20px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
          background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
          border: 'none',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          cursor: 'default'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 15px 45px rgba(0, 0, 0, 0.12)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.08)';
        }}
      >
        <div className="card-body" style={{ padding: '40px' }}>
          <div style={{ 
            display: 'flex', 
            gap: '40px', 
            alignItems: 'center',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            {/* Profile Photo - Enhanced */}
            <div style={{ textAlign: 'center' }}>
              {/* Hidden file input */}
              <input
                type="file"
                id="photoUpload"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handlePhotoUpload}
              />
              
              {/* Photo preview or placeholder - Larger size */}
              <div
                style={{
                  width: '180px',
                  height: '180px',
                  borderRadius: '50%',
                  background: photoPreview ? `url(${photoPreview})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '72px',
                  marginBottom: '20px',
                  border: '5px solid white',
                  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                {!photoPreview && <i className="fas fa-user"></i>}
              </div>
              
              {/* Upload button - Enhanced pill style with icon */}
              <button
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50px',
                  padding: '12px 28px',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                  transition: 'all 0.3s ease',
                  width: 'auto'
                }}
                onClick={() => document.getElementById('photoUpload').click()}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                }}
              >
                <i className="fas fa-camera"></i>
                {photoPreview ? 'Change Photo' : 'Upload Photo'}
              </button>
              
              {/* Show file name if uploaded */}
              {uploadedPhoto && (
                <p style={{ 
                  fontSize: '12px', 
                  color: 'var(--text-secondary)', 
                  marginTop: '12px',
                  fontStyle: 'italic'
                }}>
                  {uploadedPhoto.name}
                </p>
              )}
            </div>

            {/* Profile Details - Enhanced typography */}
            <div style={{ flex: 1, minWidth: '300px' }}>
              <h2
                style={{
                  fontSize: '36px',
                  fontWeight: 700,
                  color: '#2d3748',
                  marginBottom: '8px',
                  letterSpacing: '-0.5px'
                }}
              >
                {studentProfile.name}
              </h2>
              <p
                style={{
                  color: '#a0aec0',
                  fontSize: '15px',
                  marginBottom: '32px',
                  fontWeight: 500
                }}
              >
                <i className="fas fa-id-badge" style={{ marginRight: '8px', color: '#667eea' }}></i>
                Student ID: {studentProfile.studentId}
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '24px',
                }}
              >
                {/* Enhanced info items with better styling */}
                <div style={{
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '12px',
                      color: '#718096',
                      marginBottom: '6px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}
                  >
                    <i className="fas fa-graduation-cap" style={{ color: '#667eea' }}></i>
                    Class & Section
                  </label>
                  <p
                    style={{
                      fontSize: '16px',
                      fontWeight: 700,
                      color: '#2d3748',
                    }}
                  >
                    {studentProfile.class}
                  </p>
                </div>
                
                <div style={{
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '12px',
                      color: '#718096',
                      marginBottom: '6px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}
                  >
                    <i className="fas fa-hashtag" style={{ color: '#667eea' }}></i>
                    GR NUMBER
                  </label>
                  <p
                    style={{
                      fontSize: '16px',
                      fontWeight: 700,
                      color: '#2d3748',
                    }}
                  >
                    {studentProfile.rollNumber}
                  </p>
                </div>
                
                <div style={{
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '12px',
                      color: '#718096',
                      marginBottom: '6px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}
                  >
                    <i className="fas fa-birthday-cake" style={{ color: '#667eea' }}></i>
                    Date of Birth
                  </label>
                  <p
                    style={{
                      fontSize: '16px',
                      fontWeight: 700,
                      color: '#2d3748',
                    }}
                  >
                    {studentProfile.dateOfBirth}
                  </p>
                </div>
                
                <div style={{
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '12px',
                      color: '#718096',
                      marginBottom: '6px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}
                  >
                    <i className="fas fa-tint" style={{ color: '#667eea' }}></i>
                    Blood Group
                  </label>
                  <p
                    style={{
                      fontSize: '16px',
                      fontWeight: 700,
                      color: '#2d3748',
                    }}
                  >
                    {studentProfile.bloodGroup}
                  </p>
                </div>
                
                <div style={{
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '12px',
                      color: '#718096',
                      marginBottom: '6px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}
                  >
                    <i className="fas fa-calendar-check" style={{ color: '#667eea' }}></i>
                    Admission Date
                  </label>
                  <p
                    style={{
                      fontSize: '16px',
                      fontWeight: 700,
                      color: '#2d3748',
                    }}
                  >
                    {studentProfile.admissionDate}
                  </p>
                </div>
                
                <div style={{
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '12px',
                      color: '#718096',
                      marginBottom: '6px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}
                  >
                    <i className="fas fa-calendar-alt" style={{ color: '#667eea' }}></i>
                    Academic Year
                  </label>
                  <p
                    style={{
                      fontSize: '16px',
                      fontWeight: 700,
                      color: '#2d3748',
                    }}
                  >
                    {studentProfile.academicYear}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information - Enhanced Cards */}
      <div style={{ maxWidth: '800px' }}>
        {/* Parent Information - Enhanced with icons and better spacing */}
        <div 
          className="page-card"
          style={{
            borderRadius: '20px',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
            border: 'none',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.12)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.08)';
          }}
        >
          <div className="card-header" style={{ 
            padding: '24px 24px 16px',
            background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
            borderRadius: '20px 20px 0 0'
          }}>
            <h2 style={{ 
              fontSize: '22px', 
              fontWeight: 700,
              color: '#2d3748',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <i className="fas fa-users" style={{ color: '#667eea' }}></i>
              Parent Information
            </h2>
          </div>
          <div className="card-body" style={{ padding: '24px' }}>
            {/* Father's Details - Enhanced */}
            <div style={{ 
              marginBottom: '28px',
              paddingBottom: '28px',
              borderBottom: '2px solid #f7fafc'
            }}>
              <h4
                style={{
                  color: '#2d3748',
                  marginBottom: '16px',
                  fontSize: '18px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <i className="fas fa-male" style={{ 
                  color: '#667eea',
                  fontSize: '20px'
                }}></i>
                Father's Details
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '30px' }}>
                <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                  <i className="fas fa-user" style={{ color: '#a0aec0', fontSize: '14px', marginTop: '2px', width: '16px' }}></i>
                  <div>
                    <span style={{ fontSize: '12px', color: '#718096', fontWeight: 600, display: 'block', marginBottom: '2px' }}>Name</span>
                    <span style={{ fontSize: '15px', color: '#2d3748', fontWeight: 600 }}>{parentInfo.father.name}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                  <i className="fas fa-phone" style={{ color: '#a0aec0', fontSize: '14px', marginTop: '2px', width: '16px' }}></i>
                  <div>
                    <span style={{ fontSize: '12px', color: '#718096', fontWeight: 600, display: 'block', marginBottom: '2px' }}>Phone</span>
                    <span style={{ fontSize: '15px', color: '#2d3748', fontWeight: 600 }}>{parentInfo.father.phone}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                  <i className="fas fa-envelope" style={{ color: '#a0aec0', fontSize: '14px', marginTop: '2px', width: '16px' }}></i>
                  <div>
                    <span style={{ fontSize: '12px', color: '#718096', fontWeight: 600, display: 'block', marginBottom: '2px' }}>Email</span>
                    <span style={{ fontSize: '15px', color: '#2d3748', fontWeight: 600 }}>{parentInfo.father.email}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                  <i className="fas fa-briefcase" style={{ color: '#a0aec0', fontSize: '14px', marginTop: '2px', width: '16px' }}></i>
                  <div>
                    <span style={{ fontSize: '12px', color: '#718096', fontWeight: 600, display: 'block', marginBottom: '2px' }}>Occupation</span>
                    <span style={{ fontSize: '15px', color: '#2d3748', fontWeight: 600 }}>{parentInfo.father.occupation}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Mother's Details - Enhanced */}
            <div>
              <h4
                style={{
                  color: '#2d3748',
                  marginBottom: '16px',
                  fontSize: '18px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <i className="fas fa-female" style={{ 
                  color: '#764ba2',
                  fontSize: '20px'
                }}></i>
                Mother's Details
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '30px' }}>
                <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                  <i className="fas fa-user" style={{ color: '#a0aec0', fontSize: '14px', marginTop: '2px', width: '16px' }}></i>
                  <div>
                    <span style={{ fontSize: '12px', color: '#718096', fontWeight: 600, display: 'block', marginBottom: '2px' }}>Name</span>
                    <span style={{ fontSize: '15px', color: '#2d3748', fontWeight: 600 }}>{parentInfo.mother.name}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                  <i className="fas fa-phone" style={{ color: '#a0aec0', fontSize: '14px', marginTop: '2px', width: '16px' }}></i>
                  <div>
                    <span style={{ fontSize: '12px', color: '#718096', fontWeight: 600, display: 'block', marginBottom: '2px' }}>Phone</span>
                    <span style={{ fontSize: '15px', color: '#2d3748', fontWeight: 600 }}>{parentInfo.mother.phone}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                  <i className="fas fa-envelope" style={{ color: '#a0aec0', fontSize: '14px', marginTop: '2px', width: '16px' }}></i>
                  <div>
                    <span style={{ fontSize: '12px', color: '#718096', fontWeight: 600, display: 'block', marginBottom: '2px' }}>Email</span>
                    <span style={{ fontSize: '15px', color: '#2d3748', fontWeight: 600 }}>{parentInfo.mother.email}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                  <i className="fas fa-briefcase" style={{ color: '#a0aec0', fontSize: '14px', marginTop: '2px', width: '16px' }}></i>
                  <div>
                    <span style={{ fontSize: '12px', color: '#718096', fontWeight: 600, display: 'block', marginBottom: '2px' }}>Occupation</span>
                    <span style={{ fontSize: '15px', color: '#2d3748', fontWeight: 600 }}>{parentInfo.mother.occupation}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChildOverview;
