import React from "react";
import "./content.css";
import CourseCTA from "./CourseCTA";

function Content() {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="offer-section" id="courses">

      <p className="offer-alert">
        <span className="live-dot"></span>
        THIS OFFER WILL BE UNAVAILABLE SOON!!!
      </p>

      <h1 className="main-headline">
        Start Making <span>₹30,000/Month</span>
        <br />
        in Just <span>6 Months.</span>
      </h1>

      <p className="offer-date">
        Today is <span>{today}</span>
      </p>

      <p className="offer-message">
        This is the perfect time to build your career.
        <br />
        <span>Don't miss this offer!!!</span>
      </p>

      <div className="price-text">
        <del>₹45,000</del>
        <h2>₹40,000 <span>/-</span></h2>
        <p>ONE TIME PAYMENT</p>
      </div>

      <div className="course-title">
        <h2>
          International Montessori
          <br />
          <span>Teacher Training Course</span>
        </h2>

        <p>
          This is a better and smarter way to make money
          and take care of your family.</p>
          <p className="p"> Learn international montessori teacher training from scratch
and take the first step towards your dream. This training program is the perfect choice for 10th, 12th passed outs, college students and housewives to start their career in the teaching field!
        </p>
      </div>

      <h3 className="guarantee-text">
        100% GUARANTEED RESULTS!!!
      </h3>

      <CourseCTA></CourseCTA>

   <div className="training-details">

  <h2 className="training-main-title">
    Here's What You Will Get
    <br />
    <span>In Our Training Program</span>
  </h2>

  <h3 className="training-subtitle">
    Diploma in International Montessori Education
  </h3>

  <ul className="training-list">
    <li>Hands-on Practical Training</li>
    <li>Right Brain Education</li>
    <li>Phonics Teacher Training</li>
    <li>Diploma in Child Psychology</li>
    <li>Handwriting Teacher Training</li>
    <li>Abacus Teacher Training</li>
    <li>Diploma in Soft Skills and Business Communication</li>
    <li>Soft Skills Trainer Course</li>
    <li>Diploma in Early Childhood Education</li>
  </ul>

  {/* ELIGIBILITY */}
  <div className="training-info-section">
    <h3>ELIGIBILITY</h3>
    <div className="eligibility-list">
      <span>10TH PASS</span>
      <span>12TH PASS</span>
      <span>UNDERGRADUATE (UG)</span>
      <span>POSTGRADUATE (PG)</span>
      <span>RETURNING AFTER CAREER BREAK</span>
    </div>
  </div>

  {/* COURSE DETAILS */}
  <div className="course-details-highlight">

    <h3>COURSE <span>DETAILS</span></h3>

    <div className="detail-item">
      <h4>9–10</h4>
      <p>MONTHS</p>
      <span>Course Duration</span>
    </div>

    <div className="detail-item">
      <h4>OFFLINE</h4>
      <p>TRAINING MODE</p>
      <span>Practical Classroom Training</span>
    </div>

    <div className="detail-item">
      <h4>WEEKDAY + WEEKEND</h4>
      <p>FLEXIBLE BATCHES</p>
      <span>Choose Your Convenient Schedule</span>
    </div>

  </div>

  {/* CAREER OPPORTUNITIES */}
  <div className="training-info-section career-section">
    <h3>CAREER OPPORTUNITIES</h3>
    <ul>
      <li>Montessori Teacher</li>
      <li>Preschool Coordinator</li>
      <li>Start Your Own Preschool</li>
      <li>Home Tutor</li>
    </ul>
  </div>

  {/* PLACEMENT */}
  <div className="training-info-section placement-section">
    <h3>PLACEMENT & INTERNSHIP ASSISTANCE</h3>
    <p>100% Placement Assistance</p>
    <p>Internship Assistance for All Students</p>
  </div>

</div>
<CourseCTA></CourseCTA>


      <div className="student-heading">
        <span>👇</span>
        <h3>
          See What Recruiters Say
          <br />
          About Our Training
        </h3>
        <span>👇</span>
      </div>

      <div className="recruiter-videos">

  <div className="video-item">
    <video controls playsInline preload="auto">
      <source src="/videos/recruiter1.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="auto">
      <source src="/videos/recruiter2.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="auto">
      <source src="/videos/recruiter3.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="auto">
      <source src="/videos/recruiter4.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="auto">
      <source src="/videos/recruiter5.mp4" type="video/mp4" />
    </video>
  </div>

</div>

{/* STUDENT OPINIONS HEADING */}

<div className="student-opinions">
  <span>👇</span>

  <h3>
    See Our Students' Opinions
    <br />
    About Our Training
  </h3>

  <span>👇</span>
</div>

{/* STUDENT OPINION VIDEOS */}

<div className="student-opinion-videos">

  <div className="video-item">
    <video controls playsInline preload="metadata">
      <source src="/videos/students1.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="metadata">
      <source src="/videos/students2.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="metadata">
      <source src="/videos/students3.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="metadata">
      <source src="/videos/students4.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="metadata">
      <source src="/videos/students5.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="metadata">
      <source src="/videos/students6.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="metadata">
      <source src="/videos/students7.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="metadata">
      <source src="/videos/students8.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="metadata">
      <source src="/videos/students9.mp4" type="video/mp4" />
    </video>
  </div>

  <div className="video-item">
    <video controls playsInline preload="metadata">
      <source src="/videos/students10.mp4" type="video/mp4" />
    </video>
  </div>

</div>

<CourseCTA></CourseCTA>


    </section>
  );
}

export default Content;