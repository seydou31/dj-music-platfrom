import BookingForm from "./BookingForm";
import "../blocks/djservices.css";

function DjServices() {
  const services = [
    {
      title: "Club & Festival Sets",
      description: "High-energy DJ sets tailored for club nights and music festivals. From warm-up to headliner slots.",
      icon: "\uD83C\uDFB5",
    },
    {
      title: "Weddings & Private Events",
      description: "Curated playlists and live mixing for your special day. From ceremony to after-party.",
      icon: "\uD83C\uDF89",
    },
    {
      title: "Corporate Events",
      description: "Professional DJ services for corporate functions, product launches, and company celebrations.",
      icon: "\uD83C\uDFE2",
    },
    {
      title: "Music Production",
      description: "Custom beats, remixes, and original tracks produced to your specifications.",
      icon: "\uD83C\uDFB9",
    },
  ];

  return (
    <section className="dj-services">
      <div className="dj-services__container">
        <h2 className="dj-services__title">DJ Services</h2>
        <p className="dj-services__subtitle">
          Professional DJ and music production services for any occasion
        </p>

        <div className="dj-services__grid">
          {services.map((service, index) => (
            <div key={index} className="dj-services__card">
              <span className="dj-services__icon">{service.icon}</span>
              <h3 className="dj-services__card-title">{service.title}</h3>
              <p className="dj-services__card-desc">{service.description}</p>
            </div>
          ))}
        </div>

        <BookingForm />
      </div>
    </section>
  );
}

export default DjServices;
