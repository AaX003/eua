import "../css/About.css";

import { Shield } from "lucide-react";
import { Rocket } from "lucide-react";
import { ChartArea } from "lucide-react";
import { ArrowsUpFromLine } from "lucide-react";
import { Package } from "lucide-react";
import { Database } from "lucide-react";

import { Upload } from "lucide-react";
import { BoxSelect } from "lucide-react";
import { Download } from "lucide-react";

function About() {
  const cards = [
    {
      icon: <Shield />,
      title: "Enterprise Security",
      desc: "Bank-level encryption and compliance with SOC 2, GDPR, and HIPAA standards."
    },
    {
      icon: <Rocket />,
      title: "Powerful Architecture",
      desc: "Advanced security protocols and systems to ensure your data stays protected at all costs."
    },
    {
      icon: <ArrowsUpFromLine />,
      title: "Seamless Tool Integration",
      desc: "Connect EUA with powerful tools such as Adobe Acrobat, Google Analytics, and more for structurization."
    },
    {
      icon: <Package />,
      title: "Instant Deployment",
      desc: "Upload your software with our one-click deployment and scaling system--instant authentication."
    },
    {
      icon: <Database />,
      title: "Secure Data Privacy",
      desc: "EUA processes gigabytes of data per second with our optimizied infrastructure."
    },
    {
      icon: <ChartArea />,
      title: "Advanced Analytics",
      desc: "Receive live instructional feedback from our experts on your resume and best building practices."
    }
  ];

  const steps = [
    {
        icon: <Upload />,
        meta: 1,
        title: "Sync Your Account",
        howTo: "Authenticate with your GitHub, BitBucket, or Docker account."
    },
    {
        icon: <BoxSelect />,
        meta: 2,
        title: "Select Your Project",
        howTo: "Choose the project you'd like to deploy."
    }, 
    {
        icon: <Download />,
        meta: 3,
        title: "Deployment",
        howTo: "See it off in just a matter of seconds!"
    }
  ]

  return (
    <div className="container__about">
      <div className="pattern"></div>
      <section className="hero__about">
        <main className="hero">
          <header className="title__hero">
            <h3 className="title__about">
                Limitless Productivity,
                <span className="accent">
                  Powerful Synchronization
                </span>
            </h3>
            <p className="subtitle__about">
              EUA includes a range of powerful features
              designed to help you work smarter, faster,
              and more efficiently.
            </p>
          </header>
        </main>
      </section>
      <section className="showcase__about">
        <div className="about-display">
          {cards.map((card, idx) => (
            <div key={idx} className="about-card">
              <span className="about-icon">{card.icon}</span>
              <h4 className="about-title">{card.title}</h4>
              <p className="about-desc">{card.desc}</p>
            </div>
          ))}
        </div>
        <ul className="stats__about">
          <li className="stat__about">
            <span className="value__about">98%</span>
            <span className="text__about">Uptime</span>
          </li>
           <li className="stat__about">
            <span className="value__about">10M+</span>
            <span className="text__about">API Calls</span>
          </li>
          <li className="stat__about">
            <span className="value__about">&lt;50ms</span>
            <span className="text__about">Response Time</span>
          </li>
          <li className="stat__about">
            <span className="value__about">150+</span>
            <span className="text__about">Countries</span>
          </li>
        </ul>
      </section>
      <section className="showcase__about">
        <h3 className="title__about__showcase">
            Maximize Deployment in just
            <span className="accent">
              Three Steps
            </span>
        </h3>
        <div className="about-display">
            {steps.map((step, i) => (
                <div key={i} className="about-card">
                    <div className="icon-wrapper">
                        <span className="about-icon">{step.icon}</span>
                    </div>
                    <span className="about-meta">{step.meta}</span>
                    <h4 className="about-title">{step.title}</h4>
                    <p className="about-desc">{step.howTo}</p>
                </div>
            ))}
        </div>
      </section>
    </div>
  );
}

export default About;
