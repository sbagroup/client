import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', telephone: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' }); // Clear error on change
  };

  // Basic validation
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email))
      newErrors.email = 'Invalid email format';
    if (!formData.telephone.trim()) newErrors.telephone = 'Telephone is required';
    else if (!/^\+?\d{7,15}$/.test(formData.telephone))
      newErrors.telephone = 'Invalid telephone number';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed to submit');

      setSuccess(true);
      setFormData({ name: '', email: '', telephone: '', message: '' });
    } catch (err) {
      console.error(err);
      alert('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '400px' }}
      noValidate
    >
      {success && <p style={{ color: 'green' }}>Message sent successfully!</p>}

      <label>
        Name:
        <input name="name" value={formData.name} onChange={handleChange} />
        {errors.name && <span style={{ color: 'red', fontSize: '0.85rem' }}>{errors.name}</span>}
      </label>

      <label>
        Email:
        <input name="email" value={formData.email} onChange={handleChange} />
        {errors.email && <span style={{ color: 'red', fontSize: '0.85rem' }}>{errors.email}</span>}
      </label>

      <label>
        Telephone:
        <input name="telephone" value={formData.telephone} onChange={handleChange} />
        {errors.telephone && (
          <span style={{ color: 'red', fontSize: '0.85rem' }}>{errors.telephone}</span>
        )}
      </label>

      <label>
        Message:
        <textarea name="message" value={formData.message} onChange={handleChange} />
        {errors.message && <span style={{ color: 'red', fontSize: '0.85rem' }}>{errors.message}</span>}
      </label>

      <button type="submit" disabled={loading}>
        {loading ? 'Sending...' : 'Send'}
      </button>
    </form>
  );
}