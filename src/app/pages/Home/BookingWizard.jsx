import { useState } from "react";

function BookingWizard() {

  const [step, setStep] = useState(1);

  // =========================
  // BASIC BOOKING DETAILS
  // =========================

  const [date, setDate] = useState("");

  const [time, setTime] = useState("");

  const [theatre, setTheatre] = useState(null);


  // =========================
  // CONTACT
  // =========================

  const [name, setName] = useState("");

  const [phone, setPhone] = useState("");

  const [email, setEmail] = useState("");


  // =========================
  // OCCASION
  // =========================

  const [occasion, setOccasion] = useState("");


  // =========================
  // ADDITIONAL DETAILS
  // =========================

  const [specialMessage, setSpecialMessage] =
    useState("");


  // =========================
  // ADDONS
  // =========================

  const [cake, setCake] =
    useState({
      name: "No Cake",
      price: 0,
    });


  const [decoration, setDecoration] =
    useState({
      name: "No Decoration",
      price: 0,
    });


  const [gift, setGift] =
    useState({
      name: "No Gift",
      price: 0,
    });


  // =========================
  // VALIDATION
  // =========================

  const [errors, setErrors] =
    useState({});


  // =========================
  // PAYMENT
  // =========================

  const [paymentSuccess, setPaymentSuccess] =
    useState(false);


  // =========================
  // THEATRES
  // =========================

  const theatres = [
    {
      id: 1,
      name: "Royal Cinema",
      price: 2999,
      capacity: 8,
    },

    {
      id: 2,
      name: "Golden Theatre",
      price: 3999,
      capacity: 12,
    },

    {
      id: 3,
      name: "Couple Paradise",
      price: 1999,
      capacity: 2,
    },
  ];


  // =========================
  // TIME
  // =========================

  const times = [
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
    "9:00 PM",
  ];


  // =========================
  // OCCASIONS
  // =========================

  const occasions = [
    "Birthday",
    "Anniversary",
    "Date",
    "Proposal",
    "Other",
  ];


  // =========================
  // CAKES
  // =========================

  const cakes = [
    {
      name: "No Cake",
      price: 0,
    },

    {
      name: "Chocolate Cake",
      price: 499,
    },

    {
      name: "Red Velvet Cake",
      price: 699,
    },

    {
      name: "Photo Cake",
      price: 899,
    },
  ];


  // =========================
  // DECORATION
  // =========================

  const decorations = [
    {
      name: "No Decoration",
      price: 0,
    },

    {
      name: "Birthday Decor",
      price: 799,
    },

    {
      name: "Romantic Decor",
      price: 999,
    },

    {
      name: "Premium Decor",
      price: 1499,
    },
  ];


  // =========================
  // GIFTS
  // =========================

  const gifts = [
    {
      name: "No Gift",
      price: 0,
    },

    {
      name: "Teddy Bear",
      price: 499,
    },

    {
      name: "Flower Bouquet",
      price: 599,
    },

    {
      name: "Gift Box",
      price: 999,
    },
  ];


  // =========================
  // VALIDATE CONTACT
  // =========================

  const validateContact = () => {

    const newErrors = {};


    if (!name.trim()) {
      newErrors.name = "Name required";
    }


    if (!phone.trim()) {
      newErrors.phone = "Valid phone required";
    }
    else if (!/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone = "Valid phone required";
    }


    if (!email.trim()) {
      newErrors.email = "Valid email required";
    }
    else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = "Valid email required";
    }


    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };


  // =========================
  // NEXT STEP
  // =========================

  const nextStep = () => {

    if (step === 1) {

      if (!date || !time) {
        alert(
          "Please select date and time."
        );

        return;
      }
    }


    if (step === 2) {

      if (!theatre) {
        alert(
          "Please select a theatre."
        );

        return;
      }
    }


    if (step === 3) {

      if (!validateContact()) {
        return;
      }
    }


    if (step === 4) {

      if (!occasion) {
        alert(
          "Please select an occasion."
        );

        return;
      }
    }


    setStep(step + 1);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  // =========================
  // PREVIOUS
  // =========================

  const previousStep = () => {

    setStep(step - 1);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  // =========================
  // TOTAL
  // =========================

  const theatrePrice =
    theatre?.price || 0;

  const total =
    theatrePrice +
    cake.price +
    decoration.price +
    gift.price;


  // =========================
  // PAYMENT
  // =========================

  const handlePayment = () => {

    setPaymentSuccess(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  // =========================
  // BOOKING ID
  // =========================

  const bookingId =
    "LS" +
    new Date()
      .toISOString()
      .slice(0, 10)
      .replaceAll("-", "") +
    Math.floor(
      1000 + Math.random() * 9000
    );


  // =========================
  // CONFIRMATION
  // =========================

  if (paymentSuccess) {

    return (

      <section className="booking-page">

        <div className="confirmation-card">

          <div className="success-icon">
            🎉
          </div>

          <h1>
            Booking Confirmed!
          </h1>

          <p className="success-text">
            Your private cinema experience
            has been successfully booked.
          </p>


          <div className="confirmation-details">

            <div>
              <span>Booking ID:</span>
              <strong>
                {bookingId}
              </strong>
            </div>


            <div>
              <span>Theatre:</span>
              <strong>
                {theatre.name}
              </strong>
            </div>


            <div>
              <span>Date:</span>
              <strong>
                {date}
              </strong>
            </div>


            <div>
              <span>Time:</span>
              <strong>
                {time}
              </strong>
            </div>


            <div>
              <span>Guests:</span>
              <strong>
                {theatre.capacity}
              </strong>
            </div>


            <div>
              <span>Total:</span>
              <strong>
                ₹{total}
              </strong>
            </div>


            <div>
              <span>Payment:</span>
              <strong className="paid">
                PAID
              </strong>
            </div>

          </div>


          <button
            className="btn-primary"
            onClick={() => window.print()}
          >
            Download Receipt
          </button>

        </div>

      </section>

    );
  }


  return (

    <section className="booking-page">


      {/* =========================
          HEADER
      ========================= */}

      <div className="booking-header">

        <p>
          LUXE SCREENS
        </p>

        <h1>
          Book Your
          <span> Experience</span>
        </h1>

        <p>
          Complete the steps below to
          reserve your private theatre.
        </p>

      </div>


      {/* =========================
          PROGRESS
      ========================= */}

      <div className="booking-progress">

        {[1, 2, 3, 4, 5, 6].map(
          (number) => (

            <div
              key={number}
              className={
                step >= number
                  ? "progress-step active"
                  : "progress-step"
              }
            >

              <span>
                {number}
              </span>

            </div>

          )
        )}

      </div>


      {/* =========================
          STEP 1
      ========================= */}

      {step === 1 && (

        <div className="wizard-card">

          <div className="wizard-title">

            <span>
              01
            </span>

            <div>

              <h2>
                Date & Time
              </h2>

              <p>
                Select your preferred
                date and show time.
              </p>

            </div>

          </div>


          <div className="form-group">

            <label>
              Select Date
            </label>

            <input
              type="date"
              value={date}
              min={
                new Date()
                  .toISOString()
                  .split("T")[0]
              }
              onChange={(e) =>
                setDate(e.target.value)
              }
            />

          </div>


          <div className="form-group">

            <label>
              Select Time
            </label>

            <div className="time-grid">

              {times.map((item) => (

                <button
                  type="button"
                  key={item}
                  className={
                    time === item
                      ? "choice active"
                      : "choice"
                  }
                  onClick={() =>
                    setTime(item)
                  }
                >
                  {item}
                </button>

              ))}

            </div>

          </div>


          <button
            className="next-btn"
            onClick={nextStep}
          >
            Continue
          </button>

        </div>

      )}


      {/* =========================
          STEP 2
      ========================= */}

      {step === 2 && (

        <div className="wizard-card">

          <div className="wizard-title">

            <span>
              02
            </span>

            <div>

              <h2>
                Theatre Selection
              </h2>

              <p>
                Select your preferred
                private theatre.
              </p>

            </div>

          </div>


          <div className="theatre-selection">

            {theatres.map((item) => (

              <div
                key={item.id}
                className={
                  theatre?.id === item.id
                    ? "booking-theatre selected"
                    : "booking-theatre"
                }
              >

                <div>

                  <h3>
                    {item.name}
                  </h3>

                  <p>
                    Capacity: {item.capacity}
                  </p>

                  <h2>
                    ₹{item.price}
                  </h2>

                </div>


                <button
                  type="button"
                  onClick={() =>
                    setTheatre(item)
                  }
                >
                  {theatre?.id === item.id
                    ? "Selected"
                    : "Select"}
                </button>

              </div>

            ))}

          </div>


          <div className="wizard-buttons">

            <button
              className="back-btn"
              onClick={previousStep}
            >
              Back
            </button>

            <button
              className="next-btn"
              onClick={nextStep}
            >
              Continue
            </button>

          </div>

        </div>

      )}


      {/* =========================
          STEP 3
      ========================= */}

      {step === 3 && (

        <div className="wizard-card">

          <div className="wizard-title">

            <span>
              03
            </span>

            <div>

              <h2>
                Contact Details
              </h2>

              <p>
                Enter your contact information.
              </p>

            </div>

          </div>


          <div className="form-group">

            <label>
              Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            {errors.name && (
              <small className="error">
                {errors.name}
              </small>
            )}

          </div>


          <div className="form-group">

            <label>
              Phone
            </label>

            <input
              type="tel"
              placeholder="10 digit mobile number"
              value={phone}
              maxLength="10"
              onChange={(e) =>
                setPhone(
                  e.target.value.replace(
                    /\D/g,
                    ""
                  )
                )
              }
            />

            {errors.phone && (
              <small className="error">
                {errors.phone}
              </small>
            )}

          </div>


          <div className="form-group">

            <label>
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            {errors.email && (
              <small className="error">
                {errors.email}
              </small>
            )}

          </div>


          <div className="wizard-buttons">

            <button
              className="back-btn"
              onClick={previousStep}
            >
              Back
            </button>

            <button
              className="next-btn"
              onClick={nextStep}
            >
              Continue
            </button>

          </div>

        </div>

      )}


      {/* =========================
          STEP 4
      ========================= */}

      {step === 4 && (

        <div className="wizard-card">

          <div className="wizard-title">

            <span>
              04
            </span>

            <div>

              <h2>
                Occasion
              </h2>

              <p>
                What are you celebrating?
              </p>

            </div>

          </div>


          <div className="option-grid occasion-grid">

            {occasions.map((item) => (

              <button
                type="button"
                key={item}
                className={
                  occasion === item
                    ? "choice active"
                    : "choice"
                }
                onClick={() =>
                  setOccasion(item)
                }
              >
                {item}
              </button>

            ))}

          </div>


          <div className="form-group">

            <label>
              Special Message
            </label>

            <textarea
              rows="5"
              placeholder="Write any special request..."
              value={specialMessage}
              onChange={(e) =>
                setSpecialMessage(
                  e.target.value
                )
              }
            />

          </div>


          <div className="wizard-buttons">

            <button
              className="back-btn"
              onClick={previousStep}
            >
              Back
            </button>

            <button
              className="next-btn"
              onClick={nextStep}
            >
              Continue
            </button>

          </div>

        </div>

      )}


      {/* =========================
          STEP 5
      ========================= */}

      {step === 5 && (

        <div className="wizard-card">

          <div className="wizard-title">

            <span>
              05
            </span>

            <div>

              <h2>
                Customize Experience
              </h2>

              <p>
                Choose cakes, decoration and gifts.
              </p>

            </div>

          </div>


          {/* CAKE */}

          <div className="addon-section">

            <h3>
              Cake
            </h3>

            <div className="addon-grid">

              {cakes.map((item) => (

                <button
                  type="button"
                  key={item.name}
                  className={
                    cake.name === item.name
                      ? "addon-option active"
                      : "addon-option"
                  }
                  onClick={() =>
                    setCake(item)
                  }
                >

                  <strong>
                    {item.name}
                  </strong>

                  <span>
                    {item.price === 0
                      ? "Free"
                      : `+₹${item.price}`}
                  </span>

                </button>

              ))}

            </div>

          </div>


          {/* DECORATION */}

          <div className="addon-section">

            <h3>
              Decoration
            </h3>

            <div className="addon-grid">

              {decorations.map((item) => (

                <button
                  type="button"
                  key={item.name}
                  className={
                    decoration.name === item.name
                      ? "addon-option active"
                      : "addon-option"
                  }
                  onClick={() =>
                    setDecoration(item)
                  }
                >

                  <strong>
                    {item.name}
                  </strong>

                  <span>
                    {item.price === 0
                      ? "Free"
                      : `+₹${item.price}`}
                  </span>

                </button>

              ))}

            </div>

          </div>


          {/* GIFTS */}

          <div className="addon-section">

            <h3>
              Gifts
            </h3>

            <div className="addon-grid">

              {gifts.map((item) => (

                <button
                  type="button"
                  key={item.name}
                  className={
                    gift.name === item.name
                      ? "addon-option active"
                      : "addon-option"
                  }
                  onClick={() =>
                    setGift(item)
                  }
                >

                  <strong>
                    {item.name}
                  </strong>

                  <span>
                    {item.price === 0
                      ? "Free"
                      : `+₹${item.price}`}
                  </span>

                </button>

              ))}

            </div>

          </div>


          <div className="wizard-buttons">

            <button
              className="back-btn"
              onClick={previousStep}
            >
              Back
            </button>

            <button
              className="next-btn"
              onClick={nextStep}
            >
              Review Booking
            </button>

          </div>

        </div>

      )}


      {/* =========================
          STEP 6
      ========================= */}

      {step === 6 && (

        <div className="wizard-card summary-card">

          <div className="wizard-title">

            <span>
              06
            </span>

            <div>

              <h2>
                Booking Summary
              </h2>

              <p>
                Review your booking before payment.
              </p>

            </div>

          </div>


          <div className="summary">


            <div className="summary-row">

              <span>
                Theatre
              </span>

              <strong>
                {theatre.name}
              </strong>

              <b>
                ₹{theatre.price}
              </b>

            </div>


            <div className="summary-row">

              <span>
                Date
              </span>

              <strong>
                {date}
              </strong>

            </div>


            <div className="summary-row">

              <span>
                Time
              </span>

              <strong>
                {time}
              </strong>

            </div>


            <div className="summary-row">

              <span>
                Occasion
              </span>

              <strong>
                {occasion}
              </strong>

            </div>


            <div className="summary-row">

              <span>
                Cake
              </span>

              <strong>
                {cake.name}
              </strong>

              <b>
                ₹{cake.price}
              </b>

            </div>


            <div className="summary-row">

              <span>
                Decoration
              </span>

              <strong>
                {decoration.name}
              </strong>

              <b>
                ₹{decoration.price}
              </b>

            </div>


            <div className="summary-row">

              <span>
                Gift
              </span>

              <strong>
                {gift.name}
              </strong>

              <b>
                ₹{gift.price}
              </b>

            </div>


            <div className="summary-total">

              <span>
                Total
              </span>

              <strong>
                ₹{total}
              </strong>

            </div>

          </div>


          <div className="wizard-buttons">

            <button
              className="back-btn"
              onClick={previousStep}
            >
              Back
            </button>

            <button
              className="pay-btn"
              onClick={handlePayment}
            >
              Pay Now ₹{total}
            </button>

          </div>

        </div>

      )}

    </section>

  );
}

export default BookingWizard;