import React, { useState, useEffect } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardText,
  ListGroup,
  ListGroupItem
} from 'react-bootstrap';

const Resume = () => {
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowAnimation(true);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <h1 className="text-center mb-4">My Education and Work Experience</h1>
          <Card className="mb-4">
            <CardBody>
              <CardTitle tag="h5">
                <img src="https://img.icons8.com/color/48/000000/apple-logo.png" alt="Apple" />
                <span className="ml-2">UX/UI Designer</span>
              </CardTitle>
              <CardText>
                <small className="text-muted">Jan 2023 - May 2024</small>
              </CardText>
              <CardText>
                Cursus risus at ultrices mi tempus imperdiet nulla malesuada pellentesque elit eget gravida cum sociis natoque penatibus
              </CardText>
            </CardBody>
          </Card>
          <Card className="mb-4">
            <CardBody>
              <CardTitle tag="h5">
                <img src="https://img.icons8.com/color/48/000000/facebook-new.png" alt="Facebook" />
                <span className="ml-2">UX/UI Designer</span>
              </CardTitle>
              <CardText>
                <small className="text-muted">June 2020 - Jan 2023</small> </CardText>
              <CardText>
                Amet nisl purus in mollis nunc sed id semper risus in hendrerit gravida rutrum quisque non tellus orci ac auctor augue
              </CardText>
            </CardBody>
          </Card>
          <ListGroup>
            <ListGroupItem className={showAnimation ? 'animate__animated animate__fadeIn' : ''}>
              <strong>Skills:</strong> HTML, CSS, JavaScript, React, Bootstrap
            </ListGroupItem>
            <ListGroupItem className={showAnimation ? 'animate__animated animate__fadeIn' : ''}>
              <strong>Interests:</strong> Web Design, User Experience, Graphic Design
            </ListGroupItem>
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
};

export default Resume;