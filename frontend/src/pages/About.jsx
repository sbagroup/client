import React from 'react';
import ContactForm from '../components/Form/ContactForm.jsx';
import SatisfactionPrompt from '../components/SatisfactionPrompt.jsx';

export default function About() {
  return (
    <main style={{ padding: '1rem' }}>
      <h1>Contact Us</h1>
      <ContactForm />
      <SatisfactionPrompt />
    </main>
  );
}