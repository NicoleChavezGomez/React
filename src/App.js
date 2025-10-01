import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import {Container, Row, Col} from 'react-bootstrap';
function App() {
  return (
    <div className="App">
     <Navbar/>
     <Container>
      <Row>
         <Col md={6}>
          <p>este es un proyecto</p>
         

         </Col>
         <Col md={6}>
          <p>este es otro texto</p>
         

         </Col>
      </Row>
     

     </Container>
    </div>
  );
}

export default App;
