import "../css/Hero.css";

function Hero() {
    return (
        <div className="container__hero">
            <div className="grid"></div>
            <section className="hero__section">
                <main className="hero">
                    <header className="title__hero">
                        <h1 className="title">
                            Groundbreaking Changes with
                            <span className="accent">
                            EUA AI Solutions
                            </span>
                        </h1>
                        <p className="subtitle">
                            Harness the power of artificial intelligence to automate workflows, 
                            gain insights, and scale your operations at lightning speed.
                        </p>
                    </header>
                    <div className="cta-wrapper">
                        <button
                            className="start-free-trial-btn"
                            type="button"
                        >
                            Start Free Trial
                        </button>
                        <button 
                            className="watch-demo-btn"
                            type="button"
                        >
                            Watch Demo
                        </button>
                    </div>
                </main>
            </section>
        </div>
    );
}

export default Hero