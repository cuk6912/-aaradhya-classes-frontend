import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap';
import axios from 'axios';

const Dashboard = () => {
  const [totalStudents, setTotalStudents] = useState(0);
  const [totalCourses, setTotalCourses] = useState(0);
  const [pendingFees, setPendingFees] = useState(0);
  const [todaysPresent, setTodaysPresent] = useState(0);
  const [recentActivities, setRecentActivities] = useState([]);
  const [feeReminders, setFeeReminders] = useState([]);

  useEffect(() => {
    // Fetch dashboard metrics
    const fetchMetrics = async () => {
      try {
        const studentsRes = await axios.get('http://localhost:5000/api/students');
        setTotalStudents(studentsRes.data.length);

        const coursesRes = await axios.get('http://localhost:5000/api/courses');
        setTotalCourses(coursesRes.data.length);

        const feesRes = await axios.get('http://localhost:5000/api/fees');
        const pending = feesRes.data.filter(fee => fee.status === 'pending' || fee.status === 'partial');
        setPendingFees(pending.reduce((sum, fee) => sum + (fee.amountDue - fee.amountPaid), 0));

        const attendanceRes = await axios.get('http://localhost:5000/api/attendance');
        const today = new Date().toISOString().slice(0, 10);
        const presentToday = attendanceRes.data.filter(att => att.date.slice(0, 10) === today && att.status === 'present');
        setTodaysPresent(presentToday.length);

        // Mock recent activities and fee reminders for now
        setRecentActivities([
          { id: 1, text: 'John Doe enrolled in Math Course' },
          { id: 2, text: 'Jane Smith paid fees for Physics' },
          { id: 3, text: 'New student added: Alice Brown' },
        ]);

        setFeeReminders([
          { id: 1, student: 'Bob Johnson', amount: 500, dueDate: '2025-09-10' },
          { id: 2, student: 'Charlie Davis', amount: 750, dueDate: '2025-09-15' },
        ]);

      } catch (error) {
        console.error('Error fetching dashboard metrics:', error);
      }
    };

    fetchMetrics();
  }, []);

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Dashboard</h2>
      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center bg-primary text-white">
            <Card.Body>
              <Card.Title>{totalStudents}</Card.Title>
              <Card.Text>Total Students</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center bg-success text-white">
            <Card.Body>
              <Card.Title>{totalCourses}</Card.Title>
              <Card.Text>Total Courses</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center bg-warning text-dark">
            <Card.Body>
              <Card.Title>${pendingFees}</Card.Title>
              <Card.Text>Pending Fees</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center bg-info text-white">
            <Card.Body>
              <Card.Title>{todaysPresent}</Card.Title>
              <Card.Text>Today's Present</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={6} className="mb-4">
          <Card>
            <Card.Header>Recent Activities</Card.Header>
            <ListGroup variant="flush">
              {recentActivities.map(activity => (
                <ListGroup.Item key={activity.id}>{activity.text}</ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>
        <Col md={6} className="mb-4">
          <Card>
            <Card.Header>Fee Reminders</Card.Header>
            <ListGroup variant="flush">
              {feeReminders.map(reminder => (
                <ListGroup.Item key={reminder.id}>
                  {reminder.student} - ${reminder.amount} (Due: {reminder.dueDate})
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
