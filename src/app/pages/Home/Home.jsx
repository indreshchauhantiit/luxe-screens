import { useState } from "react";
import TheatreCard from "./TheatreCard";
import theatres from "./theatres";
import AIPlanner from "./AIPlanner";

function Home() {

  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "Can I bring my own cake?",
      answer:
        "Yes, you can bring your own cake for birthday and anniversary celebrations.",
    },
    {
      question: "How many people can attend?",
      answer:
        "The capacity depends on the theatre. Our theatres can accommodate 2 to 15 people.",
    },
    {
      question: "Can I customize decoration?",
      answer:
        "Yes, decoration can be customized according to your celebration theme.",
    },
    {
      question: "What payment methods are available?",
      answer:
        "We accept UPI, debit cards, credit cards and online payments.",
    },
  ];

  return (
    <div>

      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-content">

          <p className="hero-small">
            PREMIUM PRIVATE CINEMA
          </p>

          <h1>
            YOUR PRIVATE
            <br />
            <span>CINEMA EXPERIENCE</span>
          </h1>

          <p>
            Celebrate your special moments
            <br />
            in your own private theatre.
          </p>

          <div className="hero-buttons">

            <a
              href="/booking"
              className="btn-primary"
            >
              Book Your Theatre
            </a>

            <a
              href="/booking"
              className="book-experience"
            >
              Plan My Experience
            </a>

          </div>

        </div>

      </section>


      {/* ================= SERVICES ================= */}

      <section className="section">

        <div className="section-heading">

          <p>OUR SERVICES</p>

          <h2>
            Celebrate Every
            <span> Moment</span>
          </h2>

        </div>

        <div className="services-grid">

          <div className="service-card">
            <div className="service-icon">🎬</div>
            <h3>Private Theatre</h3>
            <p>
              Enjoy movies in your own private cinema.
            </p>
          </div>


          <div className="service-card">
            <div className="service-icon">🎂</div>
            <h3>Birthday Celebration</h3>
            <p>
              Make birthdays unforgettable.
            </p>
          </div>


          <div className="service-card">
            <div className="service-icon">❤️</div>
            <h3>Anniversary</h3>
            <p>
              Celebrate your special day together.
            </p>
          </div>


          <div className="service-card">
            <div className="service-icon">💑</div>
            <h3>Couple Date</h3>
            <p>
              A romantic private cinema experience.
            </p>
          </div>


          <div className="service-card">
            <div className="service-icon">🎈</div>
            <h3>Kids Celebration</h3>
            <p>
              Fun-filled celebrations for kids.
            </p>
          </div>


          <div className="service-card">
            <div className="service-icon">💼</div>
            <h3>Corporate Events</h3>
            <p>
              Private events for your team.
            </p>
          </div>

        </div>

      </section>


      {/* ================= THEATRES ================= */}

      <section
        className="section dark-section"
        id="theatres"
      >

        <div className="section-heading">

          <p>OUR THEATRES</p>

          <h2>
            Choose Your
            <span> Experience</span>
          </h2>

        </div>


        <div className="theatre-grid">

          {theatres.slice(0, 3).map((theatre) => (

            <TheatreCard
              key={theatre.id}
              theatre={theatre}
            />

          ))}

        </div>

      </section>


      {/* ================= AI PLANNER ================= */}

      <section id="planner">

        <AIPlanner />

      </section>


      {/* ================= BOOK ================= */}

      <section
        className="booking-section"
        id="book"
      >

        <h2>
          Ready for your
          <span> private cinema?</span>
        </h2>

        <p>
          Book your private theatre today.
        </p>

        <button className="btn-primary">
          Book Your Theatre
        </button>

      </section>


      {/* ================= FAQ ================= */}

      <section className="section faq-section">

        <div className="section-heading">

          <p>FAQ</p>

          <h2>
            Frequently Asked
            <span> Questions</span>
          </h2>

        </div>


        <div className="faq-container">

          {faqs.map((faq, index) => (

            <div
              className="faq-item"
              key={index}
            >

              <button
                onClick={() =>
                  setOpenFAQ(
                    openFAQ === index
                      ? null
                      : index
                  )
                }
              >

                {faq.question}

                <span>
                  {openFAQ === index
                    ? "−"
                    : "+"}
                </span>

              </button>


              {openFAQ === index && (
                <p>{faq.answer}</p>
              )}

            </div>

          ))}

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section
        className="contact-section"
        id="contact"
      >

        <div className="contact-info">

          <p>GET IN TOUCH</p>

          <h2>
            Let's Create
            <span> Memories</span>
          </h2>

          <p>
            Have a question or want to plan
            something special? Contact us.
          </p>

        </div>


        <form className="contact-form">

          <input
            type="text"
            placeholder="Name"
          />

          <input
            type="email"
            placeholder="Email"
          />

          <input
            type="tel"
            placeholder="Phone"
          />

          <textarea
            placeholder="Message"
            rows="5"
          ></textarea>

          <button
            type="submit"
            className="btn-primary"
          >
            Send Message
          </button>

        </form>

      </section>

    </div>
  );
}

export default Home;