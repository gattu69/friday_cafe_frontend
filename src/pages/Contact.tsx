import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-lg text-primary-foreground/80">
              We'd love to hear from you
            </p>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <Phone className="w-12 h-12 mx-auto mb-4 text-accent" />
                <h3 className="font-bold text-lg mb-2">Phone</h3>
                <p className="text-muted-foreground">+91-7048991901</p>
              </Card>

              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <Mail className="w-12 h-12 mx-auto mb-4 text-accent" />
                <h3 className="font-bold text-lg mb-2">Email</h3>
                <p className="text-muted-foreground break-all">ranashivansh42@gmail.com</p>
              </Card>

              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <MapPin className="w-12 h-12 mx-auto mb-4 text-accent" />
                <h3 className="font-bold text-lg mb-2">Location</h3>
                <p className="text-muted-foreground">Chandigarh, Sector 7</p>
              </Card>

              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <Clock className="w-12 h-12 mx-auto mb-4 text-accent" />
                <h3 className="font-bold text-lg mb-2">Hours</h3>
                <p className="text-muted-foreground">10 AM - 11 PM</p>
                <p className="text-sm text-muted-foreground">Every Day</p>
              </Card>
            </div>

            {/* Map */}
            <div className="max-w-5xl mx-auto">
              <Card className="overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.0!2d76.7933!3d30.7333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDQzJzU5LjkiTiA3NsKwNDcnMzUuOSJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Friday Café Location"
                  className="w-full"
                ></iframe>
              </Card>
            </div>
          </div>
        </section>

        {/* Directions */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">How to Find Us</h2>
              <p className="text-muted-foreground text-lg mb-8">
                We're located in the heart of Sector 7, Chandigarh. Easily accessible by car or
                public transport, with ample parking available nearby.
              </p>
              <div className="bg-accent/10 border border-accent rounded-lg p-6">
                <p className="font-semibold mb-2">Pro Tip:</p>
                <p className="text-muted-foreground">
                  Look for the golden "Friday Café" sign on the main road. We're right next to the
                  popular shopping complex in Sector 7.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
