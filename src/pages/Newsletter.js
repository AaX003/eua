import '../css/Newsletter.css';

// SVGS
import { Send } from 'lucide-react';

function Newsletter() {
  return (
    <div className="container__newsletter">
      <section className="hero__newsletter">
        <span className="newsletter-label">
            Start Your Free Trial Today
        </span>
        <main className="hero">
            <header className="title__hero">
            <h3 className="title__newsletter">
                Subscribe to <span className="accent">EUA</span>
            </h3>
            <p className="subtitle__newsletter">
                Subscribe to never miss a notification about
                limited-time deals, exclusive demos, events,
                beta drops, and more.
            </p>
            </header>
        </main>
        <ul className="stats__newsletter">
          <li className="stat__newsletter">
            No credit card required
          </li>
          <li className="stat__newsletter">
            14-day free trial
          </li>
          <li className="stat__newsletter">
            Cancel anytime
          </li>
        </ul>
      </section>
      <section className="input-container">
        <input
          id="nl-email"
          type="email"
          placeholder="Enter your email address"
          required
          autoComplete
        />
        <a 
          type="button"
          href="#!"
          className="subscribe-btn"
        >
          Subscribe <Send />
        </a>
        <a 
          type="button"
          href="#!"
          className="schedule-a-demo-btn"
        >
          Schedule a Demo →
        </a>
      </section>
    </div>
  );
}

export default Newsletter;
