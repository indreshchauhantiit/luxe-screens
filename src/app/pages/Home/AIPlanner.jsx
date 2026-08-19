import { useState } from "react";

function AIPlanner() {

  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState("");
  const [guests, setGuests] = useState("");
  const [recommendation, setRecommendation] = useState(null);


  const occasions = [
    "Birthday",
    "Anniversary",
    "Date",
    "Proposal",
    "Kids Party",
    "Other",
  ];


  const budgets = [
    "₹2000",
    "₹3000",
    "₹5000",
    "₹10000+",
  ];


  const guestOptions = [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
  ];


  const handleRecommendation = () => {

    if (!occasion || !budget || !guests) {

      alert(
        "Please select occasion, budget and number of guests."
      );

      return;
    }


    setRecommendation({

      theatre: "Royal Cinema",

      occasion: occasion,

      guests: guests,

      budget: budget,

      addons: [
        "🎂 Chocolate Cake",
        "🎈 Birthday Decoration",
        "🎁 Gift",
      ],

    });

  };


  return (

    <section className="ai-planner">


      {/* ================= HEADING ================= */}

      <div className="planner-heading">

        <p>
          AI EXPERIENCE PLANNER
        </p>

        <h1>
          Plan Your
          <span> Perfect Experience</span>
        </h1>

        <p>
          Tell us about your celebration and
          we'll recommend the perfect private
          cinema experience.
        </p>

      </div>


      {/* ================= PLANNER BOX ================= */}

      <div className="planner-box">


        {/* OCCASION */}

        <div className="planner-group">

          <label>
            Select Occasion
          </label>


          <div className="option-grid">

            {occasions.map((item) => (

              <button
                type="button"
                key={item}
                className={
                  occasion === item
                    ? "option active"
                    : "option"
                }
                onClick={() =>
                  setOccasion(item)
                }
              >
                {item}
              </button>

            ))}

          </div>

        </div>


        {/* BUDGET */}

        <div className="planner-group">

          <label>
            Budget
          </label>


          <div className="option-grid">

            {budgets.map((item) => (

              <button
                type="button"
                key={item}
                className={
                  budget === item
                    ? "option active"
                    : "option"
                }
                onClick={() =>
                  setBudget(item)
                }
              >
                {item}
              </button>

            ))}

          </div>

        </div>


        {/* GUESTS */}

        <div className="planner-group">

          <label>
            Number of Guests
          </label>


          <div className="guest-grid">

            {guestOptions.map((number) => (

              <button
                type="button"
                key={number}
                className={
                  guests === number
                    ? "guest active"
                    : "guest"
                }
                onClick={() =>
                  setGuests(number)
                }
              >
                {number}
              </button>

            ))}

          </div>

        </div>


        {/* RECOMMENDATION BUTTON */}

        <button
          type="button"
          className="recommend-btn"
          onClick={handleRecommendation}
        >
          Get Recommendation
        </button>

      </div>


      {/* ================= RESULT ================= */}

      {recommendation && (

        <div className="recommendation">


          <div className="recommendation-title">

            <span>
              ✨
            </span>

            <h2>
              Recommended For You
            </h2>

          </div>


          <div className="recommendation-card">


            {/* IMAGE */}

            <div className="recommendation-image">

              <img
                src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80"
                alt="Royal Cinema"
              />

            </div>


            {/* CONTENT */}

            <div className="recommendation-content">

              <h2>
                {recommendation.theatre}
              </h2>


              <div className="recommendation-info">


                <div>

                  <span>
                    For:
                  </span>

                  <strong>
                    {recommendation.occasion}
                  </strong>

                </div>


                <div>

                  <span>
                    Guests:
                  </span>

                  <strong>
                    {recommendation.guests}
                  </strong>

                </div>


                <div>

                  <span>
                    Budget:
                  </span>

                  <strong>
                    {recommendation.budget}
                  </strong>

                </div>


              </div>


              <h3>
                Recommended Add-ons:
              </h3>


              <div className="addons">

                {recommendation.addons.map(
                  (addon, index) => (

                    <div
                      className="addon"
                      key={index}
                    >
                      {addon}
                    </div>

                  )
                )}

              </div>


              <button
                type="button"
                className="book-experience"
                onClick={() => {
                  document
                    .getElementById("book")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    });
                }}
              >
                Book This Experience
              </button>

            </div>

          </div>

        </div>

      )}

    </section>

  );
}

export default AIPlanner;