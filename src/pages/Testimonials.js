import "../css/Testimonials.css";

// SVGS
import { IoMdStar } from "react-icons/io";

function Testimonials() {

  const reviews = [
    {
      rating: [<IoMdStar />, <IoMdStar />, <IoMdStar />, <IoMdStar />, <IoMdStar />],
      quote:
        "EUA has transformed how we handle data processing. The AI automation saved us countless hours and increased our efficiency by 300%. Absolutely game-changing.",
      reviewer: "Jeanne Masons",
      locale: "New York, NY",
    },
    {
      rating: [<IoMdStar />, <IoMdStar />, <IoMdStar />, <IoMdStar />, <IoMdStar />],
      quote:
        "The analytics dashboard is incredibly intuitive and powerful. We can now make data-driven decisions in real-time. Best investment we've made this year.",
      reviewer: "Nathan Lu",
      locale: "Los Angeles, CA",
    },
    {
      rating: [<IoMdStar />, <IoMdStar />, <IoMdStar />, <IoMdStar />, <IoMdStar />],
      quote:
        "As a startup, we needed a solution that could scale with us. NexusAI delivered exactly that - enterprise features at a price we could afford.",
      reviewer: "Felix Jones",
      locale: "San Francisco, CA",
    },
    {
      rating: [<IoMdStar />, <IoMdStar />, <IoMdStar />, <IoMdStar />, <IoMdStar />],
      quote:
        "As a business owner, I struggled with making informed data decisions until I stumbled across EUA. It has made the decision-making process easier.",
      reviewer: "Rihanna Wilson",
      locale: "Dallas, TX",
    },
    {
      rating: [<IoMdStar />, <IoMdStar />, <IoMdStar />, <IoMdStar />, <IoMdStar />],
      quote:
        "EUA helped me deploy many of my larger projects I struggled with before! It streamlined everything and increased my productivity significantly!",
      reviewer: "Sasha Coles",
      locale: "Chicago, IL",
    },
    {
      rating: [<IoMdStar />, <IoMdStar />, <IoMdStar />, <IoMdStar />, <IoMdStar />],
      quote:
        "EUA lightened a heavy load off my shoulders due to their powerful data analytics system and dedicated support. I'm a regular user.",
      reviewer: "Jason Lee",
      locale: "Columbus, OH",
    },
  ];


  return (
    <div className="container__reviews" id="reviews">
      <section className="hero__reviews">
        <header className="title__hero">
          <h3 className="title__reviews">
            What Our 
            <span className="accent">
              Customers Have to Say
            </span>
          </h3>
          <p className="subtitle__reviews">
            See what our customers have to say about their experience with EUA.
          </p>
        </header>
      </section>

      <section className="showcase__reviews">
        <div
          className="reviews-display"
          role="region"
          aria-label="Customer reviews"
          aria-live="polite"
        >
          <div className="review-card-display">
            {reviews.map((review, idx) => (
              <article key={idx} className="review-card">
                 <span className="review-rating" aria-label="Review Rating">
                  {review.rating}
                </span>
                <h4 className="review-quote">“{review.quote}”</h4>
                <div className="review-divider" aria-hidden="true" />
                <small className="review-author">{review.reviewer}</small>
                <small className="review-locale">{review.locale}</small>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Testimonials;