import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Table, Modal } from 'react-bootstrap';
import axios from 'axios';

const Fees = () => {
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newFee, setNewFee] = useState({
    student: '',
    course: '',
    amountDue: '',
    amountPaid: '',
    dueDate: '',
    status: 'pending',
  });

  useEffect(() => {
    fetchFees();
    fetchStudents();
    fetchCourses();
  }, []);

  const fetchFees = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/fees');
      setFees(response.data);
    } catch (error) {
      console.error('Error fetching fees:', error);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/courses');
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const handleAddFee = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/fees', newFee);
      setNewFee({
        student: '',
        course: '',
        amountDue: '',
        amountPaid: '',
        dueDate: '',
        status: 'pending',
      });
      setShowAddModal(false);
      fetchFees();
    } catch (error) {
      console.error('Error adding fee record:', error);
    }
  };

  const handleDeleteFee = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/fees/${id}`);
      fetchFees();
    } catch (error) {
      console.error('Error deleting fee record:', error);
    }
  };

  const handleSendReminder = async (studentPhone, studentName, amountDue, dueDate) => {
    try {
      const message = `Dear ${studentName}, this is a reminder that your tuition fee of $${amountDue} is due on ${new Date(dueDate).toLocaleDateString()}. Please make the payment soon.`;
      await axios.post('http://localhost:5000/send-whatsapp', {
        to: studentPhone,
        message: message,
      });
      alert('Fee reminder sent successfully!');
    } catch (error) {
      console.error('Error sending WhatsApp reminder:', error);
      alert('Failed to send fee reminder.');
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Fees Management</h2>

      <Button variant="primary" onClick={() => setShowAddModal(true)} className="mb-3">
        Add New Fee Record
      </Button>

      <Modal show={showAddModal} onHide={() => setShowAddModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Fee Record</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleAddFee}>
            <Form.Group className="mb-3">
              <Form.Label>Student</Form.Label>
              <Form.Select
                value={newFee.student}
                onChange={(e) => setNewFee({ ...newFee, student: e.target.value })}
                required
              >
                <option value="">Select Student</option>
                {students.map((student) => (
                  <option key={student._id} value={student._id}>
                    {student.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Course</Form.Label>
              <Form.Select
                value={newFee.course}
                onChange={(e) => setNewFee({ ...newFee, course: e.target.value })}
                required
              >
                <option value="">Select Course</option>
                {courses.map((course) => (
                  <option key={course._id} value={course._id}>
                    {course.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Amount Due</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter amount due"
                value={newFee.amountDue}
                onChange={(e) => setNewFee({ ...newFee, amountDue: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Amount Paid</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter amount paid"
                value={newFee.amountPaid}
                onChange={(e) => setNewFee({ ...newFee, amountPaid: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Due Date</Form.Label>
              <Form.Control
                type="date"
                value={newFee.dueDate}
                onChange={(e) => setNewFee({ ...newFee, dueDate: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                value={newFee.status}
                onChange={(e) => setNewFee({ ...newFee, status: e.target.value })}
              >
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="overdue">Overdue</option>
                <option value="partial">Partial</option>
              </Form.Select>
            </Form.Group>
            <Button variant="primary" type="submit">
              Add Fee Record
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      <Card>
        <Card.Header>Fee Records</Card.Header>
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Amount Due</th>
                <th>Amount Paid</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {fees.map((fee) => (
                <tr key={fee._id}>
                  <td>{fee.student ? fee.student.name : 'N/A'}</td>
                  <td>{fee.course ? fee.course.name : 'N/A'}</td>
                  <td>{fee.amountDue}</td>
                  <td>{fee.amountPaid}</td>
                  <td>{new Date(fee.dueDate).toLocaleDateString()}</td>
                  <td>{fee.status}</td>
                  <td>
                    <Button variant="info" size="sm" className="me-2" onClick={() => handleSendReminder(fee.student.phone, fee.student.name, fee.amountDue, fee.dueDate)}>
                      Send Reminder
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDeleteFee(fee._id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Fees;
