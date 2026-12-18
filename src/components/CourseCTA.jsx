
import React, { useState, useEffect } from "react";
import "./CourseCTA.css";

function CourseCTA() {
  const [showForm, setShowForm] = useState(false);

  // Open the same form when Navbar Grab Offer is clicked
  useEffect(() => {
    const handleOpenForm = () => {
      setShowForm(true);
    };

    window.addEventListener("openCourseForm", handleOpenForm);

    return () => {
      window.removeEventListener("openCourseForm", handleOpenForm);
    };
  }, []);

  // WhatsApp form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name");
    const whatsapp = formData.get("whatsapp");
    const education = formData.get("education");
    const batch = formData.get("batch");
    const investment = formData.get("investment");
    const timeline = formData.get("timeline");
    const reason = formData.get("reason") || "Not provided";

    const message = `
*NEW COURSE ENQUIRY - BRAINZY BEE*

*Name:* ${name}

*Contact Number:* ${whatsapp}

*Education:* ${education}

*Batch:* ${batch}

*Enrollment Timeline:* ${timeline}

*Why did you choose Montessori?*
${reason}
`;

    // Institute WhatsApp number with India country code
    const phoneNumber = "918838735994";

    const whatsappURL =
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    e.currentTarget.reset();
    setShowForm(false);
  };

  return (
    <section className="course-cta">

      <h2>Ready to Start Your Teaching Career?</h2>

      <p className="cta-description">
        Join our International Montessori Teacher Training Program
        and take the first step towards your dream career.
      </p>

      <button
        type="button"
        className="cta-enroll-btn"
        onClick={() => setShowForm(true)}
      >
        Enroll Now ↗
      </button>

      {showForm && (
        <div
          className="form-overlay"
          onClick={() => setShowForm(false)}
        >
          <div
            className="form-box"
            onClick={(e) => e.stopPropagation()}
          >

            <button
  type="button"
  className="form-close"
  onClick={() => setShowForm(false)}
  aria-label="Close form"
>
</button>

            <h2>Enroll Now</h2>

            <p className="form-subtitle">
              Fill in your details. Our team will contact you.
            </p>

            <form onSubmit={handleSubmit}>

              <label>Name :</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
              />

              <label>Contact Number :</label>
              <input
                type="tel"
                name="whatsapp"
                placeholder="Enter WhatsApp number"
                pattern="[0-9]{10}"
                maxLength={10}
                required
              />

              <label>Education :</label>
              <select name="education" required defaultValue="">
                <option value="" disabled>
                  Select your education
                </option>
                <option value="10th">10th</option>
                <option value="12th">12th</option>
                <option value="UG">UG</option>
                <option value="PG">PG</option>
              </select>

              <label>Batches :</label>
              <select name="batch" required defaultValue="">
                <option value="" disabled>
                  Select batch
                </option>
                <option value="Weekdays">Weekdays</option>
                <option value="Weekends">Weekends</option>
              </select>

              <label>
                When will you enroll in the program?
              </label>

              <select name="timeline" required defaultValue="">
                <option value="" disabled>
                  Select your timeline
                </option>
                <option value="Immediately">Immediately</option>
                <option value="Within a week">Within a week</option>
                <option value="Within this month">
                  Within this month
                </option>
                <option value="After few months">
                  After few months
                </option>
              </select>

              <label>
                Why did you choose Montessori? (Optional)
              </label>

              <textarea
                name="reason"
                placeholder="Tell us your reason..."
                rows={3}
              />

              <button type="submit" className="form-submit">
                Send Call Request ↗
              </button>


            </form>
          </div>
        </div>
      )}

    </section>
  );
}

export default CourseCTA;