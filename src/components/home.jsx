import React, { useState } from 'react';
const Home = () => {
  const [formData] = useState({
    name: 'Siva',
    degree: 'B.Tech',
    mailId: '2315048@nec.edu.in',
    schooling: 'Subbiah Vidyalayam',
    motherName: 'Vimala',
    fatherName: 'Ravi',
    year:'3',
    yearOfPassedOut: '2027'
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
  };
  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    margin: '20px 0',
    fontFamily: 'Arial, sans-serif'
  };
  const tdStyle = {
    padding: '15px',
    borderBottom: '1px solid #e0e0e0'
  };
  const inputStyle = {
    width: '100%',
    padding: '12px',
    boxSizing: 'border-box',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px'
  };
  const buttonStyle = {
    padding: '12px 24px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    marginTop: '20px',
    fontSize: '16px',
    fontWeight: 'bold'
  };
  const containerStyle = {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '40px',
    fontFamily: 'Arial, sans-serif'
  };
  const h1Style = {
    textAlign: 'center',
    color: 'white',
    marginBottom: '30px',
    fontSize: '2.5em',
    fontWeight: '300'
  };
  return (
    <div style={containerStyle}>
      <h1 style={h1Style}>Home Page</h1>
      <h2> Personal Details</h2>
      <form onSubmit={handleSubmit}>
        <table style={tableStyle}>
          <tbody>
            <tr>
              <td style={tdStyle}>Name</td>
              <td style={tdStyle}>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  required
                  style={inputStyle}
                />
              </td>
            </tr>
            <tr>
              <td style={tdStyle}>Degree</td>
              <td style={tdStyle}>
                <input
                  type="text"
                  name="degree"
                  value={formData.degree}
                  required
                  style={inputStyle}
                />
              </td>
            </tr>
            <tr>
              <td style={tdStyle}>Mail ID</td>
              <td style={tdStyle}>
                <input
                  type="email"
                  name="mailId"
                  value={formData.mailId}
                  required
                  style={inputStyle}
                />
              </td>
            </tr>
            <tr>
              <td style={tdStyle}>Schooling</td>
              <td style={tdStyle}>
                <input
                  type="text"
                  name="schooling"
                  value={formData.schooling}
                  required
                  style={inputStyle}
                />
              </td>
            </tr>
            <tr>
              <td style={tdStyle}>Mother Name</td>
              <td style={tdStyle}>
                <input
                  type="text"
                  name="motherName"
                  value={formData.motherName}
                  required
                  style={inputStyle}
                />
              </td>
            </tr>
            <tr>
              <td style={tdStyle}>Father Name</td>
              <td style={tdStyle}>
                <input
                  type="text"
                  name="fatherName"
                  value={formData.fatherName}
                  required
                  style={inputStyle}
                />
              </td>
            </tr>
            <tr>
              <td style={tdStyle}>Year</td>
              <td style={tdStyle}>
                <input
                  type="text"
                  name="year"
                  value={formData.year}
                  required
                  style={inputStyle}
                />
              </td>
            </tr>
            <tr>
              <td style={tdStyle}>Year of Passed Out</td>
              <td style={tdStyle}>
                <input
                  type="text"
                  name="yearOfPassedOut"
                  value={formData.yearOfPassedOut}
                  required
                  style={inputStyle}
                />
              </td>
            </tr>
          </tbody>
        </table>
        <button type="submit" style={buttonStyle}>Submit</button>
      </form>
    </div>
  );
};

export default Home;
