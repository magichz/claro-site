'use client';

import { useState, useEffect } from 'react';

// ============================================
// LOGO COMPONENT - Geometric C with clarity lens
// ============================================
function ClaroLogo({ className = "h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 50" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Geometric C mark */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <circle cx="25" cy="25" r="20" stroke="url(#logoGradient)" strokeWidth="4" fill="none" strokeDasharray="100" strokeDashoffset="25" strokeLinecap="round" />
      <circle cx="25" cy="25" r="8" fill="url(#logoGradient)" opacity="0.8" />
      {/* Wordmark */}
      <text x="55" y="33" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="700" fill="white">
        claro
      </text>
    </svg>
  );
}

// ============================================
// NAVIGATION
// ============================================
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '#about', label: 'About' },
    { href: '#products', label: 'Products' },
    { href: '#team', label: 'Team' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass py-4' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="relative z-10">
          <ClaroLogo className="h-10" />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a 
              key={link.href} 
              href={link.href}
              className="text-claro-silver hover:text-white transition-colors duration-300 text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="glass-button text-sm py-3 px-6">
            Get Started
          </a>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden relative z-10 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-6 h-0.5 bg-white mt-1.5 transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-white mt-1.5 transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>

        {/* Mobile menu */}
        <div className={`md:hidden fixed inset-0 glass transition-all duration-500 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {links.map(link => (
              <a 
                key={link.href} 
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-medium text-white hover:text-claro-cyan transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

// ============================================
// HERO SECTION
// ============================================
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Ambient glows */}
      <div className="ambient-glow ambient-glow-1" />
      <div className="ambient-glow ambient-glow-2" />
      <div className="ambient-glow ambient-glow-3" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <span className="w-2 h-2 bg-claro-emerald rounded-full animate-pulse" />
          <span className="text-sm text-claro-silver">Now launching ReviewShield AI</span>
        </div>

        {/* Main headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          See Clearly.
          <br />
          <span className="text-gradient">Act Confidently.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-claro-silver max-w-2xl mx-auto mb-12 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          Claro builds AI-powered tools that cut through noise and reveal truth. 
          We bring clarity to chaos.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.7s' }}>
          <a href="#products" className="glass-button text-lg">
            Explore Products
          </a>
          <a href="#contact" className="px-8 py-4 border border-claro-glass-border rounded-xl text-white hover:bg-claro-glass transition-all duration-300">
            Contact Us
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-24 animate-fade-in" style={{ animationDelay: '0.9s' }}>
          {[
            { value: '99.7%', label: 'Accuracy Rate' },
            { value: '<50ms', label: 'Response Time' },
            { value: '10M+', label: 'Reviews Analyzed' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</div>
              <div className="text-sm text-claro-silver mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-claro-silver/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-claro-blue rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}

// ============================================
// ABOUT SECTION
// ============================================
function AboutSection() {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <span className="text-claro-cyan text-sm font-semibold tracking-wider uppercase">About Claro</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Clarity is our
              <br />
              <span className="text-gradient">superpower.</span>
            </h2>
            <p className="text-lg text-claro-silver mb-6">
              In a world drowning in data, noise, and misinformation, Claro emerges as a beacon of truth. 
              Our name means &ldquo;clear&rdquo; in Spanish and Italian — and that&apos;s exactly what we deliver.
            </p>
            <p className="text-lg text-claro-silver mb-8">
              We build AI systems that don&apos;t just process information — they illuminate it. 
              Every product we create is designed to help you see through complexity and make 
              decisions with absolute confidence.
            </p>
            
            <div className="flex flex-wrap gap-4">
              {['Transparency', 'Precision', 'Trust', 'Innovation'].map((value) => (
                <span key={value} className="px-4 py-2 glass-card text-sm font-medium">
                  {value}
                </span>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="relative">
            <div className="glass-card p-8 relative overflow-hidden">
              {/* Abstract visualization */}
              <div className="aspect-square relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Concentric circles representing clarity/focus */}
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="absolute rounded-full border border-claro-glass-border"
                      style={{
                        width: `${i * 20}%`,
                        height: `${i * 20}%`,
                        opacity: 1 - (i * 0.15),
                        animation: `float ${3 + i}s ease-in-out infinite`,
                        animationDelay: `${i * 0.2}s`,
                      }}
                    />
                  ))}
                  {/* Center glow */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-claro-blue to-claro-cyan animate-glow" />
                </div>
              </div>
              
              {/* Floating metrics */}
              <div className="absolute top-8 right-8 glass px-4 py-2 rounded-xl text-sm">
                <span className="text-claro-emerald">●</span> AI Active
              </div>
              <div className="absolute bottom-8 left-8 glass px-4 py-2 rounded-xl text-sm">
                Processing: <span className="text-claro-cyan">2.4M</span>/sec
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// PRODUCTS SECTION
// ============================================
function ProductsSection() {
  return (
    <section id="products" className="py-32 relative">
      {/* Section divider */}
      <div className="glow-line w-full max-w-xl mx-auto mb-24" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-claro-cyan text-sm font-semibold tracking-wider uppercase">Our Products</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Built for the <span className="text-gradient">enterprise.</span>
          </h2>
        </div>

        {/* Featured Product - ReviewShield AI */}
        <div className="glass-card p-8 md:p-12 mb-12 relative overflow-hidden group">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-claro-blue/10 to-claro-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-claro-blue/20 text-claro-cyan px-3 py-1 rounded-full text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-claro-cyan rounded-full animate-pulse" />
                Flagship Product
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                ReviewShield
                <span className="text-gradient"> AI</span>
              </h3>
              
              <p className="text-lg text-claro-silver mb-6">
                The most advanced reputation management system ever built. ReviewShield AI monitors, 
                analyzes, and protects your brand across every platform in real-time.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  'Real-time sentiment analysis across 50+ platforms',
                  'AI-powered response generation and crisis detection',
                  'Competitive intelligence and market positioning',
                  'Automated fake review detection with 99.7% accuracy',
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-claro-emerald/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-claro-emerald" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-claro-silver">{feature}</span>
                  </li>
                ))}
              </ul>

              <a href="#contact" className="glass-button inline-block">
                Request Early Access
              </a>
            </div>

            {/* Product visual */}
            <div className="relative">
              <div className="glass p-6 rounded-2xl">
                {/* Mock dashboard */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                
                <div className="space-y-4">
                  {/* Sentiment bars */}
                  {[
                    { label: 'Positive', value: 78, color: 'bg-claro-emerald' },
                    { label: 'Neutral', value: 15, color: 'bg-claro-silver' },
                    { label: 'Negative', value: 7, color: 'bg-red-400' },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-claro-silver">{item.label}</span>
                        <span className="text-white font-medium">{item.value}%</span>
                      </div>
                      <div className="h-2 bg-claro-glass rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                  
                  {/* Mock metrics */}
                  <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-claro-glass-border">
                    <div className="text-center p-3 glass rounded-xl">
                      <div className="text-2xl font-bold text-gradient">2,847</div>
                      <div className="text-xs text-claro-silver">Reviews Today</div>
                    </div>
                    <div className="text-center p-3 glass rounded-xl">
                      <div className="text-2xl font-bold text-claro-emerald">+12%</div>
                      <div className="text-xs text-claro-silver">Sentiment ↑</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating notification */}
              <div className="absolute -top-4 -right-4 glass px-4 py-3 rounded-xl animate-float">
                <div className="flex items-center gap-2">
                  <span className="text-claro-emerald">⚡</span>
                  <span className="text-sm">Threat neutralized</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Coming Soon Products */}
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              name: 'InsightFlow',
              desc: 'Enterprise analytics that actually make sense.',
              status: 'Coming Q3 2026',
              icon: '📊',
            },
            {
              name: 'TruthLens',
              desc: 'Media verification and deepfake detection.',
              status: 'Coming Q4 2026',
              icon: '🔍',
            },
          ].map((product) => (
            <div key={product.name} className="glass-card p-8 group hover:border-claro-blue/30 transition-colors duration-300">
              <div className="text-4xl mb-4">{product.icon}</div>
              <h3 className="text-xl font-bold mb-2">{product.name}</h3>
              <p className="text-claro-silver mb-4">{product.desc}</p>
              <span className="text-sm text-claro-cyan">{product.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// TEAM SECTION
// ============================================
function TeamSection() {
  const team = [
    { name: 'Alex Chen', role: 'CEO & Founder', image: null },
    { name: 'Sarah Mitchell', role: 'CTO', image: null },
    { name: 'Marcus Johnson', role: 'Head of AI', image: null },
    { name: 'Emily Rodriguez', role: 'Head of Product', image: null },
  ];

  return (
    <section id="team" className="py-32 relative">
      <div className="glow-line w-full max-w-xl mx-auto mb-24" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-claro-cyan text-sm font-semibold tracking-wider uppercase">Our Team</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Brilliant minds, <span className="text-gradient">clear vision.</span>
          </h2>
          <p className="text-lg text-claro-silver mt-4 max-w-2xl mx-auto">
            We&apos;re a team of engineers, researchers, and builders who believe in the power of clarity.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div key={member.name} className="glass-card p-6 text-center group hover:border-claro-blue/30 transition-all duration-300">
              {/* Avatar placeholder */}
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-claro-blue/30 to-claro-cyan/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <span className="text-3xl font-bold text-gradient">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <h3 className="text-lg font-semibold">{member.name}</h3>
              <p className="text-claro-silver text-sm">{member.role}</p>
            </div>
          ))}
        </div>

        {/* Hiring banner */}
        <div className="mt-16 glass-card p-8 text-center">
          <h3 className="text-2xl font-bold mb-2">We&apos;re hiring.</h3>
          <p className="text-claro-silver mb-6">Join us in building the future of clarity.</p>
          <a href="#contact" className="glass-button inline-block">
            View Open Positions
          </a>
        </div>
      </div>
    </section>
  );
}

// ============================================
// CONTACT SECTION
// ============================================
function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="glow-line w-full max-w-xl mx-auto mb-24" />
      
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-claro-cyan text-sm font-semibold tracking-wider uppercase">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Let&apos;s build <span className="text-gradient">clarity together.</span>
          </h2>
        </div>

        <div className="glass-card p-8 md:p-12">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-claro-emerald/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-claro-emerald" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-2">Message sent!</h3>
              <p className="text-claro-silver">We&apos;ll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 bg-claro-glass border border-claro-glass-border rounded-xl focus:border-claro-blue focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 bg-claro-glass border border-claro-glass-border rounded-xl focus:border-claro-blue focus:outline-none transition-colors"
                    placeholder="you@company.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="company" className="block text-sm font-medium mb-2">Company</label>
                <input
                  type="text"
                  id="company"
                  className="w-full px-4 py-3 bg-claro-glass border border-claro-glass-border rounded-xl focus:border-claro-blue focus:outline-none transition-colors"
                  placeholder="Your company"
                />
              </div>

              <div>
                <label htmlFor="interest" className="block text-sm font-medium mb-2">I&apos;m interested in...</label>
                <select
                  id="interest"
                  className="w-full px-4 py-3 bg-claro-glass border border-claro-glass-border rounded-xl focus:border-claro-blue focus:outline-none transition-colors text-white"
                >
                  <option value="reviewshield">ReviewShield AI - Early Access</option>
                  <option value="enterprise">Enterprise Solutions</option>
                  <option value="partnership">Partnership Opportunities</option>
                  <option value="careers">Career Opportunities</option>
                  <option value="other">Something Else</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 bg-claro-glass border border-claro-glass-border rounded-xl focus:border-claro-blue focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your needs..."
                />
              </div>

              <button type="submit" className="w-full glass-button text-lg py-4">
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Contact info */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {[
            { label: 'Email', value: 'hello@claro.ai', icon: '✉️' },
            { label: 'Location', value: 'San Francisco, CA', icon: '📍' },
            { label: 'Social', value: '@claroai', icon: '𝕏' },
          ].map((item) => (
            <div key={item.label} className="glass p-4 rounded-xl text-center">
              <span className="text-xl">{item.icon}</span>
              <div className="text-sm text-claro-silver mt-1">{item.label}</div>
              <div className="font-medium">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// FOOTER
// ============================================
function Footer() {
  return (
    <footer className="py-12 border-t border-claro-glass-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <ClaroLogo className="h-8" />
          
          <div className="flex items-center gap-6 text-sm text-claro-silver">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
          
          <p className="text-sm text-claro-silver">
            © 2026 Claro AI, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ============================================
// MAIN PAGE
// ============================================
export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
