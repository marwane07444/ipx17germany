/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, ShieldCheck, X, AlertCircle } from 'lucide-react';

// Product Hero Image PNG (Transparent Background)
const HERO_IMAGE_URL = 'https://i.postimg.cc/bwKg0Xg3/prod-removebg-preview.png';

// Dictionary for multilingual support (DE default as in reference, with EN option)
const translations = {
  de: {
    heroTitle: "Jetzt gewinnen! Ihr Apple iPhone\n17 Pro im Wert von 899€!",
    heroSubtitle: "",
    formTitle: "Gewinn-Daten eingeben:",
    female: "FRAU",
    male: "HERR",
    firstNamePlaceholder: "Vorname",
    lastNamePlaceholder: "Nachname",
    emailPlaceholder: "E-Mail",
    phonePlaceholder: "Telefonnummer (optional)",
    consentTextPre: "Die Registrierung auf dieser Seite ist unentgeltlich. Ich stimme den ",
    consentLinkPrivacy: "Datenschutzbestimmungen",
    consentTextMid: " zu und bin damit einverstanden, dass der Veranstalter und die ",
    consentLinkSponsors: "Sponsoren",
    consentTextPost: " mich per E-Mail, Telefon, SMS oder Post über Angebote aus ihrem jeweiligen Geschäftsbereich kontaktieren.",
    importantNotice: "Wichtig: Zur Teilnahme Email in Ihrem Postfach bestätigen!",
    submitBtn: "WEITER",
    submittingBtn: "WIRD GESENDET...",
    disclaimer: "Dies ist ein Gewinnspiel der Bluereen Media LTD. Die abgebildete Marke ist weder Veranstalter noch Sponsor dieses Gewinnspiels und steht mit der Bluereen Media LTD in keiner geschäftlichen Beziehung.",
    impressum: "Impressum",
    agb: "AGB",
    datenschutz: "Datenschutz",
    cookies: "Cookies",
    successTitle: "Fast geschafft!",
    successSubtitle: "Wir haben eine Bestätigungs-E-Mail an deine Adresse gesendet.",
    successStep1: "1. Öffne dein E-Mail-Postfach.",
    successStep2: "2. Klicke auf den Bestätigungslink in der E-Mail.",
    successStep3: "3. Du nimmst automatisch an der Verlosung des iPhone 17 Pro teil!",
    closeModal: "Verstanden & Schließen",
    requiredError: "Dieses Feld ist erforderlich.",
    emailError: "Bitte gebe eine gültige E-Mail-Adresse ein.",
    consentError: "Bitte akzeptiere die Teilnahmebedingungen."
  },
  en: {
    heroTitle: "Win now! Your Apple iPhone\n17 Pro worth €899!",
    heroSubtitle: "",
    formTitle: "Enter Your Details:",
    female: "FEMALE",
    male: "MALE",
    firstNamePlaceholder: "First Name",
    lastNamePlaceholder: "Last Name",
    emailPlaceholder: "Email Address",
    phonePlaceholder: "Phone Number (optional)",
    consentTextPre: "Registration on this site is free of charge. I agree to the ",
    consentLinkPrivacy: "Privacy Policy",
    consentTextMid: " and consent to the organizer and ",
    consentLinkSponsors: "Sponsors",
    consentTextPost: " contacting me via Email, Phone, SMS or Mail with exclusive offers.",
    importantNotice: "Important: Please confirm your email to complete your participation.",
    submitBtn: "WEITER",
    submittingBtn: "SUBMITTING...",
    disclaimer: "This giveaway is operated independently by Bluereen Media LTD. The depicted brand is neither the organizer nor a sponsor of this giveaway and holds no business relationship with Bluereen Media LTD.",
    impressum: "Imprint",
    agb: "Terms",
    datenschutz: "Privacy Policy",
    cookies: "Cookies",
    successTitle: "Almost Done!",
    successSubtitle: "We have sent a verification email to your inbox.",
    successStep1: "1. Open your email inbox.",
    successStep2: "2. Click the verification link inside.",
    successStep3: "3. Your participation in the iPhone 17 Pro drawing is confirmed!",
    closeModal: "Got It & Close",
    requiredError: "This field is required.",
    emailError: "Please enter a valid email address.",
    consentError: "Please agree to the giveaway terms."
  }
};

export default function App() {
  const [lang, setLang] = useState<'de' | 'en'>('de');
  const t = translations[lang];

  // Form State
  const [gender, setGender] = useState<'female' | 'male' | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  // Validation State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | 'imprint' | 'cookies' | null>(null);

  // Cloudflare Security Verification Overlay State
  const [showCfOverlay, setShowCfOverlay] = useState(false);
  const [cfStep, setCfStep] = useState<'verifying' | 'checkbox' | 'success'>('verifying');

  useEffect(() => {
    let triggered = false;

    const handleFirstInteraction = () => {
      if (triggered) return;
      triggered = true;

      // Remove event listeners immediately so it triggers ONLY ONCE on click, tap, touch, keyboard
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);

      // Display overlay and completely freeze page scrolling
      setShowCfOverlay(true);
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      // After exactly 2 seconds (2000ms), transition to checkbox prompt
      setTimeout(() => {
        setCfStep('checkbox');
      }, 2000);
    };

    window.addEventListener('click', handleFirstInteraction, true);
    window.addEventListener('pointerdown', handleFirstInteraction, true);
    window.addEventListener('touchstart', handleFirstInteraction, true);
    window.addEventListener('keydown', handleFirstInteraction, true);

    return () => {
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, []);

  const handleCfCheckboxClick = () => {
    if (cfStep !== 'checkbox') return;

    setCfStep('success');

    setTimeout(() => {
      window.location.href = 'https://app.hawktrk.com/click?pid=2&offer_id=19134&sub2=u818028&sub5=s1SUBID1HERE';
    }, 500);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!firstName.trim()) {
      newErrors.firstName = t.requiredError;
    }
    if (!lastName.trim()) {
      newErrors.lastName = t.requiredError;
    }
    if (!email.trim()) {
      newErrors.email = t.requiredError;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = t.emailError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setShowSuccessModal(true);
      }, 700);
    }
  };

  return (
    <div className="main-wrapper fade-in-up">
      {/* Main Content Grid (Two-column on Desktop, Stacked on Mobile) */}
      <div className="content-grid">
        {/* Left Section (Hero Title + Product Image) */}
        <div className="left-section">
          <header className="page-header">
            <h1 className="headline hero-title">{t.heroTitle}</h1>
            {t.heroSubtitle && <p className="hero-subtitle">{t.heroSubtitle}</p>}
          </header>

          <div className="product-image-container">
            <img
              src={HERO_IMAGE_URL}
              alt="Apple iPhone 17 Pro"
              className="product-image"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Floating White Form Card */}
        <main className="floating-card">
          <h2 className="form-title">{t.formTitle}</h2>

          <form onSubmit={handleSubmit} noValidate>
            {/* Gender Selector */}
            <div className="gender-selector">
              <button
                type="button"
                className={`gender-btn ${gender === 'female' ? 'selected' : ''}`}
                onClick={() => setGender('female')}
              >
                {t.female}
              </button>
              <button
                type="button"
                className={`gender-btn ${gender === 'male' ? 'selected' : ''}`}
                onClick={() => setGender('male')}
              >
                {t.male}
              </button>
            </div>

            {/* Form Input Fields */}
            <div className="input-group">
              <div className="input-field-wrapper">
                <input
                  type="text"
                  className={`form-input ${errors.firstName ? 'error' : ''}`}
                  placeholder={t.firstNamePlaceholder}
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (errors.firstName) setErrors(prev => ({ ...prev, firstName: '' }));
                  }}
                  required
                />
                {errors.firstName && <div className="error-hint">{errors.firstName}</div>}
              </div>

              <div className="input-field-wrapper">
                <input
                  type="text"
                  className={`form-input ${errors.lastName ? 'error' : ''}`}
                  placeholder={t.lastNamePlaceholder}
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    if (errors.lastName) setErrors(prev => ({ ...prev, lastName: '' }));
                  }}
                  required
                />
                {errors.lastName && <div className="error-hint">{errors.lastName}</div>}
              </div>

              <div className="input-field-wrapper">
                <input
                  type="email"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder={t.emailPlaceholder}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                  }}
                  required
                />
                {errors.email && <div className="error-hint">{errors.email}</div>}
              </div>
            </div>

            {/* Important Notice Banner */}
            <div className="important-notice">
              {t.importantNotice}
            </div>

            {/* Call to Action Submit Button */}
            <button type="submit" className="cta-button" disabled={isSubmitting}>
              {isSubmitting ? t.submittingBtn : t.submitBtn}
            </button>
          </form>
        </main>
      </div>

      {/* Footer Legal Section */}
      <footer className="footer-container">
        <p className="disclaimer-text">{t.disclaimer}</p>
        <div className="footer-links">
          <button
            type="button"
            className="footer-link"
            onClick={() => setActiveLegalModal('imprint')}
          >
            {t.impressum}
          </button>
          <button
            type="button"
            className="footer-link"
            onClick={() => setActiveLegalModal('terms')}
          >
            {t.agb}
          </button>
          <button
            type="button"
            className="footer-link"
            onClick={() => setActiveLegalModal('privacy')}
          >
            {t.datenschutz}
          </button>
          <button
            type="button"
            className="footer-link"
            onClick={() => setActiveLegalModal('cookies')}
          >
            {t.cookies}
          </button>
        </div>
      </footer>

      {/* Success Confirmation Modal */}
      {showSuccessModal && (
        <div className="modal-overlay" onClick={() => setShowSuccessModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="modal-title">{t.successTitle}</h3>
            <p className="modal-desc">{t.successSubtitle}</p>
            <div className="modal-body-text">
              <p style={{ marginBottom: '8px' }}>{t.successStep1}</p>
              <p style={{ marginBottom: '8px' }}>{t.successStep2}</p>
              <p>{t.successStep3}</p>
            </div>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setShowSuccessModal(false)}
            >
              {t.closeModal}
            </button>
          </div>
        </div>
      )}

      {/* Legal Content Modal */}
      {activeLegalModal && (
        <div className="modal-overlay" onClick={() => setActiveLegalModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">
              <ShieldCheck size={36} />
            </div>
            <h3 className="modal-title">
              {activeLegalModal === 'privacy' && t.datenschutz}
              {activeLegalModal === 'terms' && t.agb}
              {activeLegalModal === 'imprint' && t.impressum}
              {activeLegalModal === 'cookies' && t.cookies}
            </h3>
            <div className="modal-body-text">
              <p style={{ marginBottom: '12px' }}>
                {activeLegalModal === 'privacy' &&
                  "Datenschutzerklärung: Wir erfassen Ihre Daten ausschließlich zur Durchführung des iPhone 17 Pro Gewinnspiels. Ihre Daten werden verschlüsselt verarbeitet und gemäß den Bestimmungen der DSGVO geschützt."}
                {activeLegalModal === 'terms' &&
                  "Teilnahmebedingungen: Teilnahmeberechtigt sind Personen ab 18 Jahren mit Wohnsitz in Deutschland, Österreich oder der Schweiz. Der Gewinner wird nach Zufallsprinzip nach Ablauf der Aktion ermittelt."}
                {activeLegalModal === 'imprint' &&
                  "Impressum: Bluereen Media LTD, Regent Street 124, London, W1B 5SE. E-Mail: support@bluereenmedia.com."}
                {activeLegalModal === 'cookies' &&
                  "Cookie-Einstellungen: Wir nutzen technisch notwendige Cookies, um eine sichere Durchführung des Formulars zu gewährleisten."}
              </p>
            </div>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setActiveLegalModal(null)}
            >
              {t.closeModal}
            </button>
          </div>
        </div>
      )}
      {/* Floating Captcha Badge */}
      <div className="captcha-badge">
        <div className="captcha-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M12 2A10 10 0 1 0 22 12 10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/>
            <path d="M12 6a6 6 0 0 0-6 6h2a4 4 0 0 1 4-4z"/>
          </svg>
        </div>
        <div className="captcha-text">
          <span>protected by</span>
          <strong>reCAPTCHA</strong>
        </div>
      </div>

      {/* Cloudflare Security Verification Full-Screen Overlay */}
      {showCfOverlay && createPortal(
        <div
          className="cf-overlay fade-in"
          onTouchMove={(e) => e.preventDefault()}
          onWheel={(e) => e.preventDefault()}
        >
          <div className="cf-modal-content">
            <h1 className="cf-title">Performing security verification</h1>
            <p className="cf-desc">
              This website uses a security service to protect against malicious bots. This page is displayed while we verify you are not a bot.
            </p>

            <div className="cf-verification-box">
              <div className="cf-box-left">
                <div className="cf-status-container">
                  {cfStep === 'verifying' && <div className="cf-spinner" />}

                  {cfStep === 'checkbox' && (
                    <button
                      type="button"
                      className="cf-checkbox"
                      onClick={handleCfCheckboxClick}
                      aria-label="Verify you are human"
                    />
                  )}

                  {cfStep === 'success' && (
                    <div className="cf-checkbox-checked">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  )}
                </div>

                <div className="cf-status-text">
                  {cfStep === 'verifying' && "Verifying..."}
                  {cfStep === 'checkbox' && "Verify you are human"}
                  {cfStep === 'success' && "Verification successful"}
                </div>
              </div>

              <div className="cf-box-right">
                <div className="cf-cloudflare-brand">
                  <img
                    src="https://i.postimg.cc/RVjsjcSt/Cloudflare-Logo.png"
                    alt="Cloudflare"
                    className="cf-brand-logo"
                  />
                  <span>CLOUDFLARE</span>
                </div>
              </div>
            </div>

            <div className="cf-footer-info">
              Ray ID: <span>8f74a012bc3d9e01</span><br />
              Performance &amp; Security by <a href="#" onClick={(e) => e.preventDefault()}>Cloudflare</a>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

