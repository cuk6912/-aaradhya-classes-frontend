import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import axios from 'axios';

const Reports = () => {
  const [reportType, setReportType] = useState('students');
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const generateReport = () => {
    // In a real application, this would trigger a backend report generation
    // and potentially a download or display of the report.
    alert(`Generating ${reportType} report... (Check console for data)`);
    console.log(`Report Type: ${reportType}`);
    if (reportType === 'students') {
      console.log('Student Data:', students);
    } else if (reportType === 'fees') {
      // Fetch and log fee data
      axios.get('http://localhost:5000/api/fees')
        .then(res => console.log('Fee Data:', res.data))
        .catch(err => console.error('Error fetching fee data for report:', err));
    } else if (reportType === 'attendance') {
      // Fetch and log attendance data
      axios.get('http://localhost:5000/api/attendance')
        .then(res => console.log('Attendance Data:', res.data))
        .catch(err => console.error('Error fetching attendance data for report:', err));
    }
  };

  const handleSendReport = async (studentPhone, studentName) => {
    try {
      const message = `Dear ${studentName}, your latest academic report from Aaradhya Classes is ready. Please contact the administration for details.`;
      await axios.post('http://localhost:5000/send-whatsapp', {
        to: studentPhone,
        message: message,
      });
      alert('Report notification sent to WhatsApp!');
    } catch (error) {
      console.error('Error sending WhatsApp report notification:', error);
      alert('Failed to send report notification.');
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Reports</h2>

      <Card className="mb-4">
        <Card.Header>Generate Reports</Card.Header>
        <Card.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Select Report Type</Form.Label>
              <Form.Select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <option value="students">Students Report</option>
                <option value="courses">Courses Report</option>
                <option value="fees">Fees Report</option>
                <option value="attendance">Attendance Report</option>
              </Form.Select>
            </Form.Group>
            <Button variant="primary" onClick={generateReport}>
              Generate Report
            </Button>
          </Form>
        </Card.Body>
      </Card>

      <Card>
        <Card.Header>Send Student Reports via WhatsApp</Card.Header>
        <Card.Body>
          <Form.Group className="mb-3">
            <Form.Label>Select Student</Form.Label>
            <Form.Select
              onChange={(e) => {
                const selectedStudent = students.find(s => s._id === e.target.value);
                if (selectedStudent) {
                  handleSendReport(selectedStudent.phone, selectedStudent.name);
                }
              }}
            >
              <option value="">Select a student to send report</option>
              {students.map((student) => (
                <option key={student._id} value={student._id}>
                  {student.name} ({student.phone})
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Reports;
