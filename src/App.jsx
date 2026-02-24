import { useEffect, useState } from "react";
import { Link, Route, Routes, useParams } from "react-router-dom";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";


const aboutInstruments = [
  "Double Decker Hot Air Oven",
  "Water Baths",
  "Humidity Chambers",
  "Vacuum Ovens",
  "Laminar Air Flow",
  "Bio Safety Cabinet",
  "Tissue Culture Rack",
  "Environmental Test Chambers (Humidity Cabinets With Cooling Arrangement)",
  "Seed Germinators",
  "Plant Growth Chamber",
  "Soxhlet Extractions Mantle (C.O.D) Apparatus",
  "Hot Plates",
  "Heating Mantle",
  "Electric Bunsen Burner",
  "Kjeldhal Digestion Unit",
  "Water Bath Shaker"
];

function HomePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    experience: "",
    resumeLink: "",
    message: ""
  });
  const [submittedApplications, setSubmittedApplications] = useState(() => {
    const saved = localStorage.getItem("labtech_career_applications");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "labtech_career_applications",
      JSON.stringify(submittedApplications)
    );
  }, [submittedApplications]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (event) => {
  event.preventDefault();

  const payload = {
    fullName: formData.fullName,
    email: formData.email,
    phone: formData.phone,
    role: formData.role,
    experience: formData.experience,
    resumeLink: formData.resumeLink,
    message: formData.message,
    createdAt: serverTimestamp()
  };

  await addDoc(collection(db, "career_applications"), payload);

  setSubmittedApplications((prev) => [
    { ...formData, id: Date.now() },
    ...prev
  ].slice(0, 5));

  setFormData({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    experience: "",
    resumeLink: "",
    message: ""
  });
};


  return (
    <>
      <section className="hero" id="home">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Precision | Durability | Reliability</p>
            <h1>Professional Laboratory Equipment for Industrial and Research Work</h1>
            <p className="hero-copy">
              LabTech designs and manufactures dependable systems for sterilization,
              incubation, thermal processing, and sample handling with responsive
              technical support.
            </p>
            <div className="hero-actions">
              <a className="btn" href="#products">Explore Products</a>
              <a className="btn btn-secondary" href="#contact">Talk to Sales</a>
            </div>
            <div className="hero-stats">
              <article>
                <strong>20+</strong>
                <span>Equipment Models</span>
              </article>
              <article>
                <strong>99%</strong>
                <span>Service Response Focus</span>
              </article>
              <article>
                <strong>24/7</strong>
                <span>Support Availability</span>
              </article>
            </div>
          </div>
          <div className="hero-panel">
            <h2>Why Manufacturers Choose LabTech</h2>
            <ul>
              <li>Consistent build quality for long production cycles</li>
              <li>Fast service support and spare availability</li>
              <li>Industrial-grade materials and safety-first design</li>
              <li>Trusted by diagnostics, pharma, and education labs</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="container section" id="products">
        <h2>Featured Products</h2>
        <p className="section-copy">Select a product to view full details and key specifications.</p>
        <div className="grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container section about" id="about">
        <h2>About LabTech</h2>
        <p>
          We manufacture scientific and laboratory instruments focused on stable
          performance, accuracy, and long service life in demanding environments.
        </p>
        <div className="about-points">
          {aboutInstruments.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <section className="container section careers" id="careers">
        <h2>Careers</h2>
        <p className="section-copy">Apply for open roles by filling this form.</p>

        <form className="career-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
          </label>

          <label>
            Email
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </label>

          <label>
            Mobile Number
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
          </label>

          <label>
            Applying Role
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="Production Engineer / Service Engineer"
              required
            />
          </label>

          <label>
            Experience (Years)
            <input
              type="number"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              min="0"
              max="40"
              required
            />
          </label>

          <label>
            Resume Link (optional)
            <input
              type="url"
              name="resumeLink"
              value={formData.resumeLink}
              onChange={handleChange}
              placeholder="https://drive.google.com/..."
            />
          </label>

          <label className="full-row">
            Message
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="Tell us about your profile"
            />
          </label>

          <button className="btn submit-btn" type="submit">Submit Application</button>
        </form>

      </section>

      <section className="container section contact" id="contact" >
        <h2>Contact Us</h2>
        <p><strong>LabTech Laboratory Products</strong></p>
        <p>No: 39 Nehru Street, Mela Ambikapuram, Trichy - 620 004, Tamil Nadu</p>
        <p><strong>GST:</strong> 33AAEFL0065G1ZR</p>
        <p><strong>Mobile:</strong> 9842586087 / 8220486087</p>
        <p><strong>Email:</strong> labtech.try@gmail.com</p>
      </section>
    </>
  );
}

function ProductPage() {
  const { id } = useParams();
  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <main className="container section">
        <h2>Product not found</h2>
        <Link className="btn" to="/">Go Home</Link>
      </main>
    );
  }

  return (
    <main className="container section product-page">
      <Link className="back-link" to="/">{"<- Back to Products"}</Link>
      <div className="product-layout">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="product-main-image"
            loading="eager"
            decoding="async"
          />
        ) : (
          <div className="product-main-image-fallback">Image Updating Soon</div>
        )}
        <div>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <h3>Key Specifications</h3>
          <ul>
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:id" element={<ProductPage />} />
      </Routes>
      <footer className="footer">
        <div className="container footer-inner">
          <p>LabTech Laboratory Products</p>
          <p>(c) 2026 All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
