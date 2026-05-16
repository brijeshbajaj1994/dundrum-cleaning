import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Helmet } from "react-helmet";

// MAIN CONTACT NUMBERS
const PHONE_CALL = "+353899883068";
const WHATSAPP = "353899883068";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP}`;

export default function LandingPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks! We will contact you shortly.");
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* SEO */}
      <Helmet>
        <title>Home Cleaning Dundrum | Professional House Cleaners Dublin</title>
        <meta
          name="description"
          content="Professional home cleaning services in Dundrum. Weekly cleaning, deep cleaning, and end-of-tenancy cleaning. Book trusted local cleaners today."
        />
      </Helmet>

      {/* HERO */}
      <section className="bg-blue-50 py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Professional Home Cleaning in Dundrum
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-6">
          Reliable, insured, and eco-friendly home cleaning services across Dundrum and South Dublin.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Button asChild>
            <a href="#quote">Get Free Quote</a>
          </Button>

          <Button asChild variant="outline">
            <a href={`tel:${PHONE_CALL}`}>📞 Call Now</a>
          </Button>

          <Button asChild className="bg-green-500 hover:bg-green-600">
            <a href={WHATSAPP_URL} target="_blank">
              💬 WhatsApp Instant Quote
            </a>
          </Button>
        </div>

        <p className="mt-4 text-sm text-gray-600">
          Fully insured • Trusted local cleaners • Same-day response
        </p>
      </section>

      {/* SERVICES */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Our Cleaning Services</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            ["Regular Home Cleaning", "Weekly or bi-weekly cleaning to keep your home spotless."],
            ["Deep Cleaning", "Deep cleaning for kitchens, bathrooms, and full home refresh."],
            ["End of Tenancy Cleaning", "Move-out cleaning for deposit-ready standards."],
            ["One-Time Cleaning", "Perfect for events, spring cleaning or renovations."],
          ].map(([title, desc]) => (
            <Card key={title}>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-2">{title}</h3>
                <p>{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-gray-50 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Why Choose Us</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-4 text-center">
          <p>✔ Fully insured & vetted cleaners</p>
          <p>✔ Eco-friendly products</p>
          <p>✔ Flexible booking times</p>
          <p>✔ Satisfaction guarantee</p>
        </div>
      </section>

      {/* GOOGLE MAPS */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6">We Cover Dundrum & Nearby Areas</h2>
        <div className="w-full h-96">
          <iframe
            title="Dundrum Map"
            className="w-full h-full rounded-xl"
            loading="lazy"
            src="https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=Dundrum,Dublin,Ireland"
          ></iframe>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">What Customers Say</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6">
              <p>“Amazing service, very professional.”</p>
              <p className="mt-2 font-semibold">— Sarah, Dundrum</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <p>“Super easy booking and great results.”</p>
              <p className="mt-2 font-semibold">— Mark, Sandyford</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* BOOKING / CALENDAR */}
      <section className="py-16 px-6 bg-blue-50">
        <h2 className="text-3xl font-bold text-center mb-6">Book a Cleaning Slot</h2>
        <div className="max-w-4xl mx-auto text-center">
          <p className="mb-4">Choose a time that suits you:</p>
          <a
            className="text-blue-600 underline"
            href="https://calendly.com/brijeshbajaj-1994/30min"
            target="_blank"
          >
            Open Booking Calendar
          </a>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="quote" className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Get Instant Quote</h2>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4">
          <Input name="name" placeholder="Your Name" onChange={handleChange} />
          <Input name="phone" placeholder="Phone Number" onChange={handleChange} />
          <Input name="email" placeholder="Email Address" onChange={handleChange} />
          <Input name="service" placeholder="Service Needed" onChange={handleChange} />
          <Textarea name="message" placeholder="Details" onChange={handleChange} />

          <Button className="w-full">Request Quote</Button>
        </form>
      </section>

      {/* FLOATING ACTION BUTTONS */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        <Button asChild className="rounded-full shadow-lg bg-green-500 hover:bg-green-600">
          <a href={WHATSAPP_URL} target="_blank">💬 WhatsApp</a>
        </Button>

        <Button asChild className="rounded-full shadow-lg">
          <a href={`tel:${PHONE_CALL}`}>📞 Call</a>
        </Button>
      </div>

      {/* FOOTER */}
      <footer className="text-center py-10 text-sm text-gray-600">
        <p>Home Cleaning Services in Dundrum & South Dublin</p>
        <p>© {new Date().getFullYear()} All rights reserved</p>
      </footer>
    </div>
  );
}
