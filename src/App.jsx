import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import icon1 from './img/icon1.png'
import icon2 from './img/icon2.png'
import icon3 from './img/icon3.png'


function App() {

  return (
   <div style={{ backgroundColor:"#6495ED", minHeight: "100vh", padding: "50px" }}>
    <Container className="bg-white rounded-4 p-5 shadow" style={{ maxWidth: "1000px" }}>
            <Row className="g-4 text-center justify-content-center">
              <Col md={4}>
                <Card>
                  <Card.Img variant="top" src={icon1}>
                  </Card.Img>
                    <Card.Body>
                    <Card.Title style={{ color: "rgba(84, 78, 78, 1)" }}>
                      PERSONAL
                    </Card.Title>
                  <p className='text-primary'>CUSTOM DOMAINS</p>
                <p className='text-primary'>SLEEPS AFTER 30 MINS OF INACTIVITY</p>
                <h3 className='fw-bold text-primary'>FREE</h3>
                <Button variant='outline-primary'>SIGN UP</Button>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4}>
                <Card>
                  <Card.Img variant="top" src={icon2}>
                  </Card.Img>
                    <Card.Body>
                    <Card.Title style={{ color: "rgba(84, 78, 78, 1)" }}>
                     SMALL TEAM
                    </Card.Title>
                    <p className='text-primary'>NEVER SLEEPS</p>
                    <p className='text-primary'>MULTIPLE WORKERS FOR MORE POWERFUL APPS</p>
                    <h3 className='fw-bold text-primary'>$150</h3>
                     <Button variant='outline-primary'>FREE</Button>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4}>
                <Card>
                  <Card.Img variant="top" src={icon3}>
                  </Card.Img>
                    <Card.Body>
                    <Card.Title style={{ color: "rgba(84, 78, 78, 1)" }}>
                      ENTERPRISES
                    </Card.Title>
                    <p className="text-primary">DEDICATED</p>              
                    <p className='text-primary'>SIMPLE HORIZONTAL SCALABILITY MOBILITY</p>
                    <h3 className='fw-bold text-primary'>$400</h3>
                    <Button variant='outline-primary'>FREE</Button>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
    </Container>
   </div>
  )
}

export default App
