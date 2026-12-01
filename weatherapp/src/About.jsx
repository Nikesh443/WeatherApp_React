import "./About.css";

export default function About(){
    return(
        <main className="about-page">
            <section className="about-card" aria-labelledby="about-title">
                <div className="about-intro">
                    <p className="about-eyebrow">A clearer view of your day</p>
                    <h1 id="about-title">Weather, made simple.</h1>
                    <p className="about-description">
                        Weatherly brings the conditions that matter into one calm,
                        easy-to-read dashboard, so you can plan your day with confidence.
                    </p>
                </div>

                <div className="about-features">
                    <article className="about-feature">
                        <span className="about-feature-icon" aria-hidden="true">01</span>
                        <h2>Current conditions</h2>
                        <p>See the temperature, humidity, wind, pressure, and visibility at a glance.</p>
                    </article>
                    <article className="about-feature">
                        <span className="about-feature-icon" aria-hidden="true">02</span>
                        <h2>Local weather</h2>
                        <p>Check weather details for selected cities across Nepal.</p>
                    </article>
                    <article className="about-feature">
                        <span className="about-feature-icon" aria-hidden="true">03</span>
                        <h2>Your preferences</h2>
                        <p>Switch between Celsius and Fahrenheit, and choose a light or dark theme.</p>
                    </article>
                </div>

                <p className="about-credit">
                    Weather data provided by OpenWeather.
                </p>
            </section>
        </main>
    )
}