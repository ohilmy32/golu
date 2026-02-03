import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const customStyles = {
    root: {
        '--coral': '#E07B4C',
        '--teal': '#7FBFB5',
        '--dusty-rose': '#C4A69D',
        '--lavender': '#C8B4DC',
        '--peach': '#E6C8B4',
        '--cream': '#F5F0EB',
        '--dark-ui': '#1A1A1A',
        '--text-dark': '#2D2D2D',
        '--border-thick': '3px solid var(--dark-ui)',
        '--border-thin': '1px solid var(--dark-ui)',
        '--radius-pill': '100px',
        '--radius-card': '40px',
        '--font-display': "var(--font-jakarta)",
        '--font-ui': "var(--font-jakarta)",
        '--font-serif': "var(--font-pencerio)"
    }
};

const QuotePill = ({ children, highlighted }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`quote-pill ${highlighted ? 'highlighted' : ''}`}
            style={{
                border: highlighted ? '2px solid #E07B4C' : '2px solid #F5F0EB',
                padding: '1rem 2rem',
                borderRadius: '100px',
                fontFamily: "var(--font-pencerio)",
                fontStyle: 'italic',
                fontSize: '1.5rem',
                transition: 'all 0.3s ease',
                cursor: 'default',
                background: highlighted ? '#E07B4C' : (isHovered ? '#F5F0EB' : 'transparent'),
                color: isHovered && !highlighted ? '#1A1A1A' : '#F5F0EB',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)'
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {children}
        </div>
    );
};

const WhyNaseebPage = () => {
    const navigate = useNavigate();


    useEffect(() => {
        window.scrollTo(0, 0);

        // Fonts are already loaded in index.css

        const style = document.createElement('style');
        style.textContent = `
      @keyframes float {
        0%, 100% { transform: rotate(-15deg) translateY(0); }
        50% { transform: rotate(-15deg) translateY(-10px); }
      }
      
      .btn-cta:hover {
        transform: translate(-2px, -2px);
        box-shadow: 4px 4px 0px #1A1A1A;
        background: #E6C8B4 !important;
      }

      .nav-link:hover {
        color: #E07B4C;
      }

      @media (max-width: 1024px) {
        .headline-grid {
          grid-template-columns: 1fr !important;
          margin-bottom: 2rem !important;
        }
        .content-mask {
          grid-template-columns: 1fr !important;
        }
        .sticker-container {
          position: relative !important;
          top: auto !important;
          left: auto !important;
          margin: -4rem auto 2rem auto !important;
        }
        .solution-section {
          grid-template-columns: minmax(0, 1fr) !important;
        }
        .solution-card {
          margin: 0 auto !important;
        }
      }

      @media (max-width: 768px) {
        .hero {
          padding: 8rem 1rem 2rem 1rem !important;
        }
        .hero-headline {
          font-size: 3.2rem !important;
          line-height: 0.9 !important;
        }
        .pill-badge {
          padding: 1.5rem !important;
          transform: rotate(0deg) !important;
          width: 100% !important;
          box-sizing: border-box !important;
          margin-top: 1rem !important;
          margin-bottom: 1rem !important;
        }
        .pill-text {
            font-size: 1.8rem !important;
        }
        .manifesto-block, .problem-block {
          padding: 2rem !important;
        }
        .section-header {
          text-align: center;
        }
        .manifesto-text {
          margin-top: 0rem !important;
          font-size: 1.1rem !important;
          max-width: 100% !important;
        }
        .problem-block {
          border-radius: 0 0 40px 40px !important;
        }
        .problem-content h2 {
            font-size: 3rem !important;
            line-height: 1 !important;
        }
        .problem-content p {
            font-size: 1.1rem !important;
            max-width: 100% !important;
        }
        .pressure-section {
            margin-top: 0 !important;
        }
        .final-cta {
            padding-bottom: 2rem !important;
            padding-top: 2rem !important;
        }
        .page-container {
            padding-bottom: 0px !important;
        }
        .solution-section {
            padding-bottom: 2rem !important;
            text-align: center !important;
        }
        .solution-section h2, .solution-section p {
            text-align: center !important;
        }
      }
    `;
        document.head.appendChild(style);

        return () => {
            document.head.removeChild(style);
        };
    }, []);

    return (
        <div className="page-container" style={{ background: '#F5F0EB', color: '#1A1A1A', fontFamily: "var(--font-jakarta)", width: '100%', overflowX: 'hidden', paddingBottom: '100px' }}>
            <main className="hero" style={{ padding: '4rem 3rem 8rem 3rem', maxWidth: '1600px', margin: '0 auto', position: 'relative' }}>
                <div className="headline-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', alignItems: 'center', gap: '2rem', marginBottom: '-1rem' }}>
                    <h1 className="hero-headline" style={{ fontFamily: "var(--font-jakarta)", fontSize: 'clamp(5rem, 11vw, 12rem)', lineHeight: '0.85', textTransform: 'uppercase', color: '#1A1A1A', margin: 0, fontWeight: 800 }}>
                        Let's Change<br />Courting
                    </h1>

                    <div className="pill-badge" style={{ background: '#7FBFB5', borderRadius: '200px', padding: '3rem 4rem', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', transform: 'rotate(2deg)', border: '3px solid #1A1A1A' }}>
                        <span className="pill-text" style={{ fontFamily: "var(--font-pencerio)", fontSize: '2.5rem', fontStyle: 'italic', color: '#1A1A1A', textAlign: 'center', lineHeight: 1 }}>
                            Intentional &<br />Private
                        </span>

                    </div>
                </div>

                <h1 className="hero-headline" style={{ fontFamily: "var(--font-jakarta)", fontSize: 'clamp(5rem, 11vw, 12rem)', lineHeight: '0.85', textTransform: 'uppercase', color: '#1A1A1A', margin: 0, fontWeight: 800 }}>For Good.</h1>

                <div className="content-mask" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, marginTop: '2rem', borderRadius: '40px', overflow: 'hidden', border: '3px solid #1A1A1A', background: '#fff', position: 'relative' }}>
                    <div className="manifesto-block" style={{ padding: '4rem', background: '#E6C8B4', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>


                        <div className="manifesto-text" style={{ fontFamily: "var(--font-jakarta)", fontSize: '1.5rem', lineHeight: '1.4', fontWeight: 500, maxWidth: '90%', color: '#1A1A1A', marginTop: '8rem' }}>
                            <p>Naseeb exists because most dating apps are not trying to help you find your person. They are trying to keep you swiping until your thumb develops muscle memory. The longer you stay, the more they win.</p>
                            <br />
                            <p>Most matches lead to absolutely nothing. People swipe out of boredom, curiosity, or because they are killing time. Conversations fade. Intentions stay unclear.</p>
                        </div>

                        <div className="manifesto-highlight" style={{ fontFamily: "var(--font-jakarta)", fontSize: '4rem', textTransform: 'uppercase', lineHeight: '0.9', marginTop: '2rem', fontWeight: 800 }}>
                            TIME GETS<br />WASTED.
                        </div>
                    </div>

                    <div className="problem-block" style={{ padding: '4rem', background: '#c8b4dc', position: 'relative', minHeight: '500px' }}>
                        <div className="problem-content" style={{ position: 'relative', zIndex: 2, color: '#1A1A1A', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                            <h2 style={{ fontFamily: "var(--font-jakarta)", fontSize: '5rem', lineHeight: '0.9', textTransform: 'uppercase', marginBottom: '1rem', fontWeight: 800, color: '#1A1A1A' }}>
                                YOU'RE DONE<br />AUDITIONING.
                            </h2>
                            <p style={{ fontSize: '1.25rem', maxWidth: '40ch', marginBottom: '2rem' }}>
                                Tired of broadcasting that you're single to the entire world? You want privacy. A little peace. You already know what you are looking for.
                            </p>
                            <button
                                onClick={() => navigate('/beta')}
                                className="btn-cta"
                                style={{ background: '#E07B4C', border: '3px solid #1A1A1A', padding: '0.8rem 2rem', borderRadius: '100px', fontFamily: "var(--font-jakarta)", textTransform: 'uppercase', fontSize: '1.1rem', cursor: 'pointer', color: '#1A1A1A', alignSelf: 'flex-start', fontWeight: 700 }}
                            >
                                Find Your Naseeb
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <section className="pressure-section" style={{ padding: '6rem 3rem', background: '#1A1A1A', color: '#F5F0EB', marginTop: '-4rem', paddingTop: '8rem', position: 'relative', zIndex: 0 }}>
                <h2 className="section-header" style={{ fontFamily: "var(--font-jakarta)", fontSize: 'clamp(2.5rem, 6vw, 4rem)', textTransform: 'uppercase', marginBottom: '1rem', fontWeight: 800, textAlign: 'center' }}>
                    Tired of the Questions?
                </h2>
                <div className="pressure-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center', marginTop: '3rem' }}>
                    <QuotePill>"Shaadi kab hai?"</QuotePill>
                    <QuotePill>"Oorad guurso?"</QuotePill>
                    <QuotePill>"3obalek"</QuotePill>
                    <QuotePill>"Kala wada kawey?"</QuotePill>
                    <QuotePill highlighted>"So... are you seeing anyone?"</QuotePill>
                </div>
            </section>

            <section className="solution-section" style={{ padding: '6rem 3rem', maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                <div className="text-content">
                    <h2 style={{ fontFamily: "var(--font-jakarta)", fontSize: '4.5rem', lineHeight: '0.9', textTransform: 'uppercase', marginBottom: '2rem', fontWeight: 800 }}>
                        Modern Tech.<br />Timeless Values.
                    </h2>
                    <p style={{ fontSize: '1.25rem', lineHeight: '1.5', marginBottom: '2rem' }}>
                        Traditional matchmakers can feel awkward, expensive, and stuck in the past. Naseeb brings modern technology to something timeless: helping you meet your life partner with intention, respect, and discretion.
                    </p>
                    <p style={{ fontSize: '1.25rem', lineHeight: '1.5', fontFamily: "var(--font-jakarta)" }}>
                        If both sides agree, Naseeb connects you directly through a private video chat or phone call. No endless messaging. No games.
                    </p>
                </div>

                <div className="solution-card" style={{ background: '#C8B4DC', border: '3px solid #1A1A1A', borderRadius: '40px', padding: '3rem', boxShadow: '12px 12px 0px #1A1A1A' }}>
                    <h3 style={{ fontFamily: "var(--font-jakarta)", fontSize: '3rem', textTransform: 'uppercase', marginBottom: '1.5rem', fontWeight: 800 }}>
                        How We Win
                    </h3>
                    <ul style={{ listStyle: 'none' }}>
                        <li style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 500 }}>
                            <span style={{ width: '12px', height: '12px', background: '#E07B4C', border: '2px solid #1A1A1A', borderRadius: '50%', display: 'block' }}></span>
                            No public profiles screaming "available"
                        </li>
                        <li style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 500 }}>
                            <span style={{ width: '12px', height: '12px', background: '#E07B4C', border: '2px solid #1A1A1A', borderRadius: '50%', display: 'block' }}></span>
                            Thoughtful matches based on preferences
                        </li>
                        <li style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 500 }}>
                            <span style={{ width: '12px', height: '12px', background: '#E07B4C', border: '2px solid #1A1A1A', borderRadius: '50%', display: 'block' }}></span>
                            Explanations for why you were introduced
                        </li>
                        <li style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 500 }}>
                            <span style={{ width: '12px', height: '12px', background: '#E07B4C', border: '2px solid #1A1A1A', borderRadius: '50%', display: 'block' }}></span>
                            Real conversation, when it feels right
                        </li>
                    </ul>
                    <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '2px solid #1A1A1A' }}>
                        <p style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
                            Built and designed by Muslims. For people who are serious.
                        </p>
                    </div>
                </div>
            </section>

            <div className="final-cta" style={{ textAlign: 'center', padding: '8rem 3rem' }}>

                <h2 style={{ fontFamily: "var(--font-jakarta)", fontSize: 'clamp(4rem, 10vw, 8rem)', lineHeight: '0.9', textTransform: 'uppercase', marginBottom: '2rem', fontWeight: 800 }}>
                    Naseeb Wins<br />When You Do.
                </h2>
                <button
                    onClick={() => navigate('/beta')}
                    className="btn-cta"
                    style={{ background: '#C4A69D', border: '3px solid #1A1A1A', padding: '1.5rem 4rem', borderRadius: '100px', fontFamily: "var(--font-jakarta)", textTransform: 'uppercase', fontSize: '1.5rem', cursor: 'pointer', color: '#1A1A1A', fontWeight: 700 }}
                >
                    Apply Now
                </button>
            </div>


        </div>
    );
};

export default WhyNaseebPage;
