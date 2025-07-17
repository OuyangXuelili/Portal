import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import './InternationalTraining.css';


const InternationalTraining = () => {
  return (
    <div className="international-training">
      <TopBar />
      <PtitHeader />
                <section
            className="hero-banner1"
            style={{
              backgroundImage: `url('https://sununi.edu.vn/wp-content/uploads/2021/12/14-du-hoc-hoc-bong.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              height: '550px',
              color: 'white',
              position: 'relative'
            }}
          >
            <div className="hero-overlay">
              <div className="hero-content">
                <h1 className="hero-title">From the past to the future</h1>
                <p className="hero-subtitle">
                  Shaping global minds at Center for International Education, PTIT
                </p>
                <a href="#" className="hero-button">Find your pathway →</a>

                <div className="hero-tags">
                  <span className="hero-tag">📖 2025 Joint Program Enrollment</span>
                  <span className="hero-tag">📖 High-quality Program</span>
                  <span className="hero-tag">📖 IT – Japanese Market Oriented</span>
                </div>
              </div>
            </div>
          </section>

        <main className="main-content international-programs">
            <div className="container">
              <p className="subheading">For domestic students</p>
              <h1 className="main-title">Study abroad</h1>

              <div className="search-bar">
                <input type="text" placeholder="Find your course" />
                <button className="search-btn">🔍</button>
              </div>

              <div className="program-grid">
                {[
                  {
                    title: "Information Technology",
                    countries: ["🇦🇺"],
                    levels: ["Undergraduate", "Postgraduate"],
                  },
                  {
                    title: "Multimedia Technology",
                    countries: ["🇬🇧", "🇦🇺"],
                    levels: ["Undergraduate"],
                  },
                  {
                    title: "Multimedia Communication",
                    countries: ["🇦🇺"],
                    levels: ["Undergraduate"],
                  },
                  {
                    title: "Finance Technology",
                    countries: ["🇬🇧"],
                    levels: ["Undergraduate"],
                  },
                ].map((program, index) => (
                  <div className="program-card" key={index}>
                    <p className="program-subtitle">Global Pathway Programs</p>
                    <h3 className="program-title">{program.title}</h3>
                    <div className="program-flags">{program.countries.join(" ")}</div>
                    <div className="program-levels">
                      {program.levels.map((lvl, i) => (
                        <span key={i} className={`badge badge-${lvl.toLowerCase()}`}>
                          {lvl}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bottom-action">
                <a href="#" className="articulation-btn">Articulation Program →</a>
              </div>
            </div>
          </main>
          <section className="study-vietnam">
            <div className="study-vietnam-container">
              <div className="study-vietnam-text">
                <p className="subheading">For international students</p>
                <h2 className="title1">Study in Vietnam</h2>
                <p className="description">
                  Discover a unique blend of academic excellence, cultural immersion, and global connections
                  that will enrich your personal and professional growth
                </p>

                <div className="study-levels">
                  <div className="study-option">
                    📚 Undergraduate
                  </div>
                  <div className="study-option">
                    📖 Postgraduate
                  </div>
                </div>

                <a href="#" className="contact-btn">Contact Us →</a>
              </div>

              <div className="study-vietnam-image">
                <img src="/images/sanbong.png" alt="PTIT campus" />
              </div>
            </div>
          </section>
          <section className="scholarship-section">
                  <div className="scholarship-container">
                    <div className="scholarship-map">
                      <img src="/images/bando.png" alt="World map" />
                    </div>
                    <div className="scholarship-content">
                      <h2>Scholarship Opportunities</h2>
                      <p>
                        Discover your opportunities through scholarships from top universities and industry partners
                      </p>
                      <div className="scholarship-regions">
                        <div className="region-btn">Study in<br /><strong>Australia</strong></div>
                        <div className="region-btn">Study in<br /><strong>Europe</strong></div>
                        <div className="region-btn">Study in<br /><strong>Asia</strong></div>
                      </div>
                    </div>
                  </div>
                </section>



      <PtitFooter />
    </div>
  );
};

export default InternationalTraining;
