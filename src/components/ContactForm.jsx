import React from "react";
import { Container, Form, Button } from "react-bootstrap";

function ContactForm() {
  return (
    <section id="contact" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5">Contact Us</h2>
        <Form className="w-75 mx-auto">
          <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Your Name" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control type="email" placeholder="Your Email" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control as="textarea" rows={4} placeholder="Your Message" />
          </Form.Group>
          <div className="text-center">
            <Button variant="dark" type="submit">Send Message</Button>
          </div>
        </Form>
      </Container>
    </section>
  );
}

export default ContactForm;
