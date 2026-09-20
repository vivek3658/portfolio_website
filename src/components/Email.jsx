import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  Check, 
  Phone, 
  MapPin, 
  Terminal,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon, XTwitterIcon } from './Icons';
import { BackendService } from '../services/backendService';

const Email = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: null,
    message: ''
  });

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('vivekmakwana9408@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: null, message: '' });

    try {
      const result = await BackendService.dispatchMessage(formData);
      setStatus({
        submitting: false,
        success: true,
        error: null,
        message: result.message
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        submitting: false,
        success: false,
        error: err.message || 'Error processing your message. Please try the direct email option.',
        message: ''
      });
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setStatus({ submitting: false, success: false, error: null, message: '' });
  };

  return (
    <section id="contact" className="contact-section-wrap">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <Mail size={16} />
            <span>Direct Communication</span>
          </div>
          <h2 className="section-title">
            Get in <span className="title-accent">Touch</span>
          </h2>
          <p className="section-subtitle">
            Interested in discussing backend systems, internship opportunities, or microservices architecture? 
            Send me a message or connect directly.
          </p>
        </div>

        <div className="contact-layout-grid">
          
          {/* Left Column: Direct Info Cards */}
          <div className="contact-info-col">
            <div className="contact-info-card">
              <h3 className="info-card-title">Contact Information</h3>
              <p className="info-card-desc">
                Feel free to reach out directly via email, phone, or LinkedIn. I am actively open to discussing software engineering roles.
              </p>

              <div className="info-items-list">
                
                {/* Email Item */}
                <div className="info-item">
                  <div className="info-item-icon icon-blue">
                    <Mail size={18} />
                  </div>
                  <div className="info-item-text">
                    <span className="info-label">Email Address</span>
                    <div className="copy-email-row">
                      <a href="mailto:vivekmakwana9408@gmail.com" className="info-val">
                        vivekmakwana9408@gmail.com
                      </a>
                      <button 
                        onClick={handleCopyEmail} 
                        className="btn-copy-email"
                        title="Copy email to clipboard"
                      >
                        {copied ? <Check size={14} className="text-emerald" /> : <Copy size={14} />}
                        <span className="copy-tooltip">{copied ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Phone Item */}
                <div className="info-item">
                  <div className="info-item-icon icon-green">
                    <Phone size={18} />
                  </div>
                  <div className="info-item-text">
                    <span className="info-label">Phone & WhatsApp</span>
                    <a href="tel:+919426235581" className="info-val">
                      +91 94262 35581
                    </a>
                  </div>
                </div>

                {/* Location Item */}
                <div className="info-item">
                  <div className="info-item-icon icon-amber">
                    <MapPin size={18} />
                  </div>
                  <div className="info-item-text">
                    <span className="info-label">Location</span>
                    <span className="info-val">Ahmedabad, Gujarat, India</span>
                  </div>
                </div>

              </div>

              {/* Social Profiles Grid */}
              <div className="contact-social-grid">
                <a 
                  href="https://github.com/vivek3658" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="social-btn-card"
                >
                  <GithubIcon size={18} />
                  <div>
                    <span className="social-btn-title">GitHub</span>
                    <span className="social-btn-sub">@vivek3658</span>
                  </div>
                </a>

                <a 
                  href="https://www.linkedin.com/in/vivekmakwana3" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="social-btn-card"
                >
                  <LinkedinIcon size={18} />
                  <div>
                    <span className="social-btn-title">LinkedIn</span>
                    <span className="social-btn-sub">/in/vivekmakwana3</span>
                  </div>
                </a>

                <a 
                  href="https://leetcode.com/u/vivek3658/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="social-btn-card"
                >
                  <LeetcodeIcon size={18} />
                  <div>
                    <span className="social-btn-title">LeetCode</span>
                    <span className="social-btn-sub">95+ Solved</span>
                  </div>
                </a>

                <a 
                  href="https://x.com/VivekMakwana369" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="social-btn-card"
                >
                  <XTwitterIcon size={18} />
                  <div>
                    <span className="social-btn-title">X (Twitter)</span>
                    <span className="social-btn-sub">@VivekMakwana369</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Embedded Backend Contact Form */}
          <div className="contact-form-col">
            <div className="contact-form-card">
              <div className="form-card-header">
                <h3 className="form-title">Send a Direct Message</h3>
                <span className="backend-active-pill">
                  <span className="pulse-dot-small"></span>
                  <span>Integrated Backend Active</span>
                </span>
              </div>

              {status.success && (
                <div className="form-alert success">
                  <CheckCircle2 size={18} />
                  <div>
                    <strong>Message Sent Successfully!</strong>
                    <p>{status.message}</p>
                  </div>
                </div>
              )}

              {status.error && (
                <div className="form-alert error">
                  <AlertCircle size={18} />
                  <div>
                    <strong>Notice:</strong>
                    <p>{status.error}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Your Name</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange} 
                      placeholder="John Doe"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Your Email <span className="text-danger">*</span>
                    </label>
                    <input 
                      type="email" 
                      id="email"
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange} 
                      placeholder="john@example.com"
                      required 
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    Subject <span className="text-danger">*</span>
                  </label>
                  <input 
                    type="text" 
                    id="subject"
                    name="subject" 
                    value={formData.subject} 
                    onChange={handleChange} 
                    placeholder="Backend Internship / NovelForge Discussion"
                    required 
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Message <span className="text-danger">*</span>
                  </label>
                  <textarea 
                    id="message"
                    name="message" 
                    value={formData.message} 
                    onChange={handleChange} 
                    rows={5}
                    placeholder="Hi Vivek, I came across your backend portfolio and NovelForge microservices architecture..."
                    required 
                    className="form-textarea"
                  ></textarea>
                </div>

                <div className="form-actions">
                  <button 
                    type="button" 
                    onClick={handleReset} 
                    className="btn-form-clear"
                  >
                    Clear
                  </button>
                  <button 
                    type="submit" 
                    disabled={status.submitting}
                    className="btn-form-submit"
                  >
                    <Send size={16} className={status.submitting ? 'spin' : ''} />
                    <span>{status.submitting ? 'Sending Message...' : 'Send Message'}</span>
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Email;