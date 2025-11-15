import React from "react";
import './Homepage.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import azeem_avatar from '../assets/azeem-avatar.png';

function Homepage() {
  return (
    <div>
        <section name="intro" class="intro-div ">
            <div>
                <img src={azeem_avatar} alt="Avatar" class=" border bg-white p1 border-light-gray circle square-150 lazyloaded change"/>
                <h1 class="titles">Azeem Shaikh</h1>
                <p class="sub-text body-font gray mt-0 h3 regular">Software Engineer, Reader, Gamer</p>
            </div>
        </section>
        <section name="about-me" class="about-me">
            <Container>
                <Row className="justify-content-md-center">
                    <Col md="3" offset-md="3" cols="12">
                        <div class="about-me-title mb2">
                            <h3>About Me</h3>
                        </div>
                        <div class="about-me-text">
                            Hi, I am Azeem Shaikh. I am a Full Stack Engineer working with Django and Vue.
                            I love solving problems, watching football, reading, and going on long walks. 
                            I have spent the past two years creating pipelines for report generation and a few web dev projects.
                            I am currently learning AWS, this and all further projects will be deployed via AWS.
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    </div>
  );
}

export default Homepage;