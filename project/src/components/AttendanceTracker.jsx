import React, { useState, useCallback, useMemo } from 'react';

// Sample data is kept outside the component to prevent re-creation on re-renders.
const initialStudents = [
  { id: 1, name: 'Alice Smith' },
  { id: 2, name: 'Bob Johnson' },
  { id: 3, name: 'Charlie Brown' },
  { id: 4, name: 'Diana Prince' },
  { id: 5, name: 'Ethan Hunt' },
  { id: 6, name: 'Fiona Glenanne' },
  { id: 7, name: 'George Michael' },
];

function EnhancedAttendanceTracker() {
  // --- STATE MANAGEMENT ---
  const [students, setStudents] = useState(() => 
    initialStudents.map(student => ({ ...student, isPresent: false }))
  );

  // --- EVENT HANDLERS ---
  const handleCheckboxChange = useCallback((studentId) => {
    setStudents(currentStudents =>
      currentStudents.map(student =>
        student.id === studentId
          ? { ...student, isPresent: !student.isPresent }
          : student
      )
    );
  }, []); 

  const handleMarkAll = () => {
    setStudents(currentStudents =>
      currentStudents.map(s => ({ ...s, isPresent: true }))
    );
  };

  const handleResetAll = () => {
    setStudents(currentStudents =>
      currentStudents.map(s => ({ ...s, isPresent: false }))
    );
  };

  // --- DERIVED STATE & VALUES ---
  const presentCount = useMemo(() => {
    return students.filter(student => student.isPresent).length;
  }, [students]);

  const allPresent = presentCount === students.length;

  // --- STYLES ---
  const styles = {
    // Enhanced: Centered on screen, white background, and darker text for visibility
    container: {
      fontFamily: 'Segoe UI, sans-serif',
      padding: '25px',
      border: '1px solid #ddd',
      borderRadius: '12px',
      maxWidth: '450px',
      // Centering the div both horizontally and vertically
      position: 'absolute', // Allows for top/left/transform centering
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)', // Pulls it back by half its own width/height
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      backgroundColor: 'white', // Changed to white for better contrast
      color: '#333', // Darker text color for visibility
    },
    header: {
      marginBottom: '20px',
      borderBottom: '1px solid #eee',
      paddingBottom: '15px',
    },
    counter: {
      fontSize: '1.2em',
      color: allPresent ? '#28a745' : '#555', // Adjusted for visibility
      transition: 'color 0.3s ease',
    },
    counterNumber: {
      fontWeight: 'bold',
      color: allPresent ? '#28a745' : '#007bff',
    },
    list: {
      listStyleType: 'none',
      padding: 0,
      margin: 0,
    },
    listItem: {
      padding: '12px 5px',
      borderBottom: '1px solid #eee',
      display: 'flex',
      alignItems: 'center',
      cursor: 'pointer',
      fontSize: '1.1em', // Slightly larger font for names
    },
    checkbox: {
      marginRight: '12px',
      width: '20px', // Slightly larger checkbox
      height: '20px', // Slightly larger checkbox
      cursor: 'pointer',
      accentColor: '#007bff', // Changes checkbox color in modern browsers
    },
    buttonContainer: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '25px',
      gap: '10px', // Space between buttons
    },
    button: {
      padding: '10px 18px',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'background-color 0.2s ease, transform 0.1s ease, opacity 0.2s ease',
      flexGrow: 1, // Make buttons fill available space
    },
    buttonDisabled: {
        opacity: 0.6,
        cursor: 'not-allowed',
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Enhanced Attendance Tracker 📝</h2>
        <h3 style={styles.counter}>
          Total Present: 
          <span style={styles.counterNumber}> {presentCount}</span> / {students.length}
        </h3>
      </div>
      
      <ul style={styles.list}>
        {students.map((student) => (
          <li key={student.id} style={styles.listItem}>
            <label style={{ display: 'flex', width: '100%', alignItems: 'center', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={student.isPresent}
                onChange={() => handleCheckboxChange(student.id)}
                style={styles.checkbox}
              />
              {student.name}
            </label>
          </li>
        ))}
      </ul>

      <div style={styles.buttonContainer}>
        <button 
          onClick={handleMarkAll} 
          style={{
            ...styles.button, 
            backgroundColor: '#cce5ff', 
            color: '#004085',
            ...(allPresent && styles.buttonDisabled) // Apply disabled styles
          }}
          disabled={allPresent}
        >
          Mark All
        </button>
        <button 
          onClick={handleResetAll} 
          style={{
            ...styles.button, 
            backgroundColor: '#f8d7da', 
            color: '#721c24',
            ...(presentCount === 0 && styles.buttonDisabled) // Apply disabled styles
          }}
          disabled={presentCount === 0}
        >
          Reset All
        </button>
      </div>
    </div>
  );
}

export default EnhancedAttendanceTracker;