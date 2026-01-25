import { useState, useEffect } from 'react'
import './App.css'
import logo from './assets/logo.svg'

function App() {
  // Carousel images - replace these paths with your actual image files
  const carouselImages = [
    `${import.meta.env.BASE_URL}images/carousel-1.jpeg`,
    `${import.meta.env.BASE_URL}images/carousel-2.jpeg`,
    `${import.meta.env.BASE_URL}images/carousel-3.jpeg`,
    `${import.meta.env.BASE_URL}images/carousel-4.jpeg`,
    `${import.meta.env.BASE_URL}images/carousel-6.jpeg`,
  ]

  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Auto-slide functionality
  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [carouselImages.length, isPaused])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
  }
  return (
    <div className="page">
      {/* Top Contact Bar */}
      <div className="topBar">
        <div className="container topBarInner">
          <div className="contactInfo">
            {/* <span>information@amastraining.com</span> */}
            <a href="tel:+919257152129">(+91) 9257152129</a>
            {/* <span>(+91) 9257152129 </span> */}
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="nav">
        <div className="container navInner">
          <div className="brand">
            <img src={logo} alt="Sam Defence Academy Logo" className="logoImg" />
            <div>
              <div className="brandMain">Sam Defence Academy</div>
              <div className="brandSub">SERVICE APTITUDE MENTORSHIP</div>
            </div>
          </div>

          <nav className="navLinks" aria-label="Primary">
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#ssb-courses">SSB Courses</a>
            <a href="#written-courses">Written Courses</a>
            <a href="#study-material">Study Material</a>
            <a href="#gallery">Gallery</a>
            <a href="#upcoming-courses">Upcoming Courses</a>
            <a href="#ssb-books">SSB Books</a>
            <a href="#news">News</a>
          </nav>
        </div>
      </header>

      {/* Image Carousel */}
      <section 
        className="carouselSection"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="carouselContainer">
          <button className="carouselBtn carouselBtnPrev" onClick={goToPrevious} aria-label="Previous slide">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          <div className="carouselWrapper">
            {carouselImages.map((image, index) => (
              <div
                key={index}
                className={`carouselSlide ${index === currentSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url(${image})` }}
              >
                <div className="carouselOverlay"></div>
              </div>
            ))}
          </div>

          <button className="carouselBtn carouselBtnNext" onClick={goToNext} aria-label="Next slide">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        </button>

          {/* Dots indicator */}
          <div className="carouselDots">
            {carouselImages.map((_, index) => (
              <button
                key={index}
                className={`carouselDot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <main>
        {/* Hero Section */}
        <section id="home" className="hero">
          <div className="container heroContent">
            <img src={logo} alt="Sam Defence Academy Logo" className="heroLogo" />
            <h1 className="heroTitle">Sam Defence Academy</h1>
            <p className="heroSubtitle">Training the young generation for a Career in the Indian Armed Forces</p>
          </div>
        </section>

        {/* About Sam Defence Academy */}
        <section id="about" className="section">
          <div className="container">
            <h2 className="sectionTitle">ABOUT SAM DEFENCE ACADEMY</h2>
            <div className="aboutContent">
              <p>
                Sam Defence Academy is dedicated to training the young generation of nation-loving students for a Career in the Indian Armed Forces. Traditionally, a true leader is a military leader who leads his men into battle. History is replete with examples of wars wherein the war was an acid test of true leadership of any army. Leader has to have skills, acumen, and vision and these come from what we call is Leadership qualities.
              </p>
              <p>
                In the Selection of Officers for the Indian Armed forces what is assessed are these qualities/traits in potential candidates. These qualities, often referred to as leadership traits are at different levels of development in different people. Sam Defence Academy is unique in the sense that here we will not coach you for your SSB we will help you develop these traits so that your personality becomes suitable for undertaking the elite training academies of Army, Navy and Air Force.
              </p>
              <a href="#about" className="btn btnPrimary">Read More About Us</a>
            </div>
          </div>
        </section>

        {/* Upcoming Courses */}
        <section id="upcoming-courses" className="section sectionAlt">
          <div className="container">
            <h2 className="sectionTitle">UPCOMING COURSES</h2>
            <div className="posterContainer">
              <img 
                src={`${import.meta.env.BASE_URL}images/offline-ssb-poster.jpg`}
                alt="Offline SSB Batches - SAM Defence Academy" 
                className="coursePoster"
              />
            </div>
          </div>
        </section>

        {/* SSB Books */}
        <section id="ssb-books" className="section">
          <div className="container">
            <h2 className="sectionTitle">SSB BOOKS</h2>
            <div className="booksGrid">
              <div className="bookCard">
                <h3>A-Do-IT-YOURSELF COMPLETE GUIDE SSB VOL-II (SUGGESTED ANSWERS), TO FAQs ASKED IN SSB</h3>
                <a href="#ssb-books" className="btn">Read More</a>
              </div>
              <div className="bookCard">
                <h3>LATEST A-Do-IT-YOURSELF COMPLETE GUIDE SSB VOL-I</h3>
                <a href="#ssb-books" className="btn">Read More</a>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="section sectionAlt">
          <div className="container">
            <h2 className="sectionTitle">PHOTO GALLERY</h2>
            <div className="photoGallery">
              <div className="photoGrid">
                {carouselImages.map((image, index) => (
                  <div key={index} className="photoCard">
                    <img 
                      src={image} 
                      alt={`Gallery photo ${index + 1}`}
                      className="photoImage"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Student Feedback */}
        <section className="section">
          <div className="container">
            <h2 className="sectionTitle">STUDENT FEEDBACK</h2>
            <div className="testimonialsGrid">
              <div className="testimonialCard">
                <p className="testimonialText">
                  "Its really PROUD to be a part of such great ACADEMY...!! The classes are superb with all the required facilities and so COOPERATING faculty. You can even share any kind of problem with the main AUTHORITIES. All over the academy team in very INSPIRING and full of ENTHUSIASM..The most admiring part is that the tutors focus on CONCEPTUAL development..!! So I recommend students aspiring for SSB to join "Sam Defence Academy" for enhancing your knowledge and to get best RESULTS..!!"
                </p>
                <div className="testimonialAuthor">
                  <strong>ABHISHEK</strong>
                  <span>DELHI</span>
                </div>
              </div>
              <div className="testimonialCard">
                <p className="testimonialText">
                  "Its our privilege to b a part of Sam Defence Academy.. I personally found it to be an amazing institute.. Faculty over here is very cooperative and devoted towards their work.. Academy provides a very nice atmosphere to the students.... Aspirants for SSB should join this academy.... I pay my gratitude to the faculty as well as director of the institute who helped me to discover myself with their complete passion....... Many of d students of this academy have travelled to their dream destination... The extra circular program of this institute is also amazing..."
                </p>
                <div className="testimonialAuthor">
                  <strong>SWAPNIL KUMAR</strong>
                  <span>DELHI</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Blogs */}
        <section className="section sectionAlt">
          <div className="container">
            <h2 className="sectionTitle">OUR BLOGS</h2>
            <div className="blogsGrid">
              <div className="blogCard">
                <div className="blogDate">07JAN</div>
                <h3>Sam Defence Academy 2025 SUCCESS</h3>
                <a href="#news" className="btn">Read More</a>
              </div>
              <div className="blogCard">
                <div className="blogDate">18SEP</div>
                <h3>From a Homemaker and Mother to a daring Officer- Journey of Lt Priyanka Khot</h3>
                <a href="#news" className="btn">Read More</a>
              </div>
              <div className="blogCard">
                <div className="blogDate">18SEP</div>
                <h3>Journey of Lt. Updesh from an Agniveer to a Commissioned Officer in the Indian Army</h3>
                <a href="#news" className="btn">Read More</a>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Opportunities */}
        {/* <section className="section">
          <div className="container">
            <h2 className="sectionTitle">UPCOMING OPPORTUNITIES</h2>
            <div className="opportunitiesGrid">
              <div className="opportunityCard">
                <h3>N.D.A & N.A. Examination (I), 2026</h3>
                <ul className="opportunityList">
                  <li>Date of notification : 10.12.2025</li>
                  <li>Last Date of Application : 30.10.2025</li>
                  <li>Date of Commencement of Examination : 12.04.2026</li>
                </ul>
              </div>
              <div className="opportunityCard">
                <h3>N.D.A & N.A. Examination (II), 2026</h3>
                <ul className="opportunityList">
                  <li>Date of notification : 20.05.2026</li>
                  <li>Last Date of Application : 09.06.2026</li>
                  <li>Date of Commencement of Examination : 13.09.2026</li>
                </ul>
              </div>
              <div className="opportunityCard">
                <h3>C.D.S. Examination (I), 2026</h3>
                <ul className="opportunityList">
                  <li>Date of notification : 10.12.2025</li>
                  <li>Last Date of Application : 30.12.2025</li>
                  <li>Date of Commencement of Examination : 12.04.2026</li>
                </ul>
              </div>
              <div className="opportunityCard">
                <h3>C.D.S. Examination (II), 2026</h3>
                <ul className="opportunityList">
                  <li>Date of notification : 20.05.2026</li>
                  <li>Last Date of Application : 09.06.2026</li>
                  <li>Date of Commencement of Examination : 13.09.2026</li>
                </ul>
              </div>
              <div className="opportunityCard">
                <h3>AFCAT 1, 2026 Examination</h3>
                <ul className="opportunityList">
                  <li>Date of notification : 02.12.2025</li>
                  <li>Duration of Application : 02.12.2025 to 31.12.2025</li>
                  <li>Last Date of Correction in Application : 12.01.2026</li>
                  <li>Date of Commencement of Examination : 22-23.02.2026</li>
                </ul>
              </div>
              <div className="opportunityCard">
                <h3>AFCAT 2, 2026 Examination</h3>
                <ul className="opportunityList">
                  <li>Date of notification : 02.06.2026</li>
                  <li>Duration of Application : 02.06.25 to 01.07.26</li>
                  <li>Last Date of Correction in Application : 01.07.26</li>
                  <li>Date of Commencement of Examination : 23-24 Aug 2026</li>
                </ul>
              </div>
            </div>
          </div>
        </section> */}

        {/* Forthcoming SSB Training Batches */}
        {/* <section className="section sectionAlt">
          <div className="container">
            <h2 className="sectionTitle">FORTHCOMING SSB TRG BATCHES</h2>
            <div className="batchesList">
              <div className="batchCard">
                <h3>Upcoming 3 Weeks SSB Course</h3>
                <ul className="batchList">
                  <li>1. 04 Aug 2025 to 22nd Aug 2025</li>
                  <li>2. 25th Aug 2025 to 12th Sep 2025</li>
                  <li>3. 23rd Sep 2025 to 10th Oct 2025</li>
                  <li>4. 13th Oct 2025 to 31st Oct 2025</li>
                  <li>5. 03rd Nov 2025 to 21st Nov 2025</li>
                  <li>6. 24th Nov 2025 to 11 Dec 2025</li>
                  <li>7. 14th Dec 2025 to 31st Dec 2025</li>
                </ul>
              </div>
            </div>
          </div>
        </section> */}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footerGrid">
          <div className="footerSection">
            <img src={logo} alt="Sam Defence Academy Logo" className="footerLogo" />
            <h3>ABOUT SAM DEFENCE ACADEMY</h3>
            <p>
              Sam Defence Academy is dedicated to training the young generation of nation-loving students for a Career in the Armed Forces of the country. Our core focus is on developing leadership qualities and preparing students for the elite training academies of Army, Navy and Air Force.
        </p>
      </div>
          <div className="footerSection">
            <h3>Useful Link</h3>
            <ul className="footerLinks">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#news">Blog</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footerSection">
            <h3>Contact Info</h3>
            <ul className="footerContact">
              <li><strong>Address:</strong> PLOT A/A NEAR BISHNOI DHARAMSHALA, RATANADA, JODHPUR</li>
              <li><strong>Call Us:</strong> (+91) 9257152129</li>
              {/* <li><strong>Email:</strong> information@amastraining.com</li> */}
            </ul>
          </div>
        </div>
        <div className="footerBottom">
          <div className="container">
            <p>© {new Date().getFullYear()} Sam Defence Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
            {/* ✅ WhatsApp Floating Button */}
            <a
        href="https://wa.me/919257152129?text=Hello%20Sam%20Defence%20Academy%2C%20I%20would%20like%20to%20know%20more%20about%20your%20courses."
        className="whatsappFloat"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor">
          <path d="M16 3C9.38 3 4 8.38 4 15c0 2.64.86 5.08 2.32 7.06L4 29l7.12-2.28A11.9 11.9 0 0016 27c6.62 0 12-5.38 12-12S22.62 3 16 3z" />
        </svg>
      </a>
    </div>
  )
}

export default App
