import { useState } from "react";
import "./index.css";

const places = [
  { name: "Jind", state: "Haryana", type: "History & Heritage", icon: "🏛️", description: "Discover the history and cultural identity of Jind." },
  { name: "Jaipur", state: "Rajasthan", type: "Historical City", icon: "🏰", description: "Explore royal architecture, forts and traditions." },
  { name: "Varanasi", state: "Uttar Pradesh", type: "Culture & Heritage", icon: "🛕", description: "Discover centuries of history and living traditions." },
  { name: "Hampi", state: "Karnataka", type: "Ancient Heritage", icon: "🗿", description: "Explore the remains of a historic civilisation." }
];

const categories = [
  ["🏛️", "Historical Places"], ["🏘️", "Villages"], ["🎭", "Culture"],
  ["🌿", "Nature"], ["🍲", "Local Food"], ["🧭", "Travel Guides"]
];

export default function App() {
  const [search, setSearch] = useState("");
  const filteredPlaces = places.filter(place =>
    `${place.name} ${place.state} ${place.type}`.toLowerCase().includes(search.toLowerCase())
  );

  return <div className="app">
    <header className="navbar">
      <a className="brand" href="#"><span className="brand-icon">◉</span> LOK<span>ATLAS</span></a>
      <nav><a href="#explore">Explore</a><a href="#categories">Categories</a><a href="#about">About</a></nav>
      <a className="contribute" href="#contribute">+ Contribute</a>
    </header>
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">DISCOVER INDIA · PRESERVE ITS STORIES</span>
          <h1>Every Place<br/>Has a <span>Story.</span></h1>
          <p>Explore the history, culture, people and hidden places of India. Discover stories from every corner of the country.</p>
          <div className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search a city, town or village..."/><button onClick={() => document.getElementById("explore").scrollIntoView({behavior:"smooth"})}>Explore</button></div>
          <div className="hero-note">HISTORY · CULTURE · HERITAGE · TRAVEL</div>
        </div>
        <div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="india-symbol">भारत</div><div className="map-caption"><span>✦</span> THE STORIES OF INDIA</div></div>
      </section>
      <section className="section" id="categories">
        <div className="section-heading"><div><span className="eyebrow">EXPLORE YOUR INTERESTS</span><h2>Discover by category</h2></div></div>
        <div className="category-grid">{categories.map(([icon,title]) => <button className="category-card" key={title} onClick={() => setSearch(title.split(" ")[0])}><span>{icon}</span><strong>{title}</strong><small>Discover stories →</small></button>)}</div>
      </section>
      <section className="section" id="explore">
        <div className="section-heading"><div><span className="eyebrow">START YOUR JOURNEY</span><h2>Places worth discovering</h2></div><span className="count">{filteredPlaces.length} places</span></div>
        <div className="place-grid">{filteredPlaces.map(place => <article className="place-card" key={place.name}><div className="place-art"><span>{place.icon}</span><small>INDIA</small></div><div className="place-info"><span className="place-state">{place.state}</span><h3>{place.name}</h3><p>{place.description}</p><span className="place-type">{place.type}</span></div></article>)}{filteredPlaces.length===0 && <p>No matching sample places. Try another search.</p>}</div>
      </section>
      <section className="map-section"><span className="eyebrow">EXPLORE GEOGRAPHICALLY</span><h2>India is full of stories.</h2><p>From famous cities to the smallest villages, every place deserves to be discovered.</p><div className="map-placeholder"><span>🇮🇳</span><strong>INDIA MAP</strong><small>Interactive map planned for the next development stage</small></div></section>
      <section className="contribute-section" id="contribute"><span className="eyebrow">YOUR PLACE. YOUR STORY.</span><h2>Help preserve the stories of India.</h2><p>Share local history, photographs, videos and knowledge about your city or village.</p><button onClick={() => alert("Community contributions are coming soon!")}>Become a Contributor →</button></section>
      <section className="about-section" id="about"><h2>Discover. Explore. Preserve.</h2><p>LokAtlas is being built to make the history, culture and identity of every place accessible to everyone.</p></section>
    </main>
    <footer><a className="brand" href="#">LOKATLAS</a><p>Every Place Has a Story.</p><small>© 2026 LokAtlas · Built to preserve India's stories.</small></footer>
  </div>;
}
