import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import diningAreaImage from "@/assets/dining-area.jpg";

const Dining = () => {
  const features = [
    { icon: "👥", title: "Spacious Seating", description: "Comfortable seating for groups and families" },
    { icon: "🎵", title: "Ambient Music", description: "Soft background music for a pleasant experience" },
    { icon: "💡", title: "Perfect Lighting", description: "LED lighting creating a cozy atmosphere" },
    { icon: "🌟", title: "Private Tables", description: "Book private tables for special occasions" },
    { icon: "❄️", title: "Climate Controlled", description: "Perfect temperature year-round" },
    { icon: "📱", title: "Free WiFi", description: "Stay connected while you dine" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Dining Area</h1>
            <p className="text-lg text-primary-foreground/80">
              Best Café Dining in Chandigarh Sector-7
            </p>
          </div>
        </section>

        {/* Main Image */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <img
                src={diningAreaImage}
                alt="Friday Café Dining Area"
                className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* Description */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">A Space Designed for Comfort</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Step into our thoughtfully designed dining area where modern elegance meets cozy
                comfort. Our space features black leather seating, gold accents, and white marble
                tables that create an atmosphere of sophistication and warmth.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Whether you're catching up with friends, having a business meeting, or enjoying a
                quiet meal alone, our dining area provides the perfect setting for any occasion.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Dining Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {features.map((feature, idx) => (
                <Card key={idx} className="p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Capacity */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <Card className="p-12 text-center bg-card">
                <h2 className="text-3xl font-bold mb-6">Seating Capacity</h2>
                <p className="text-5xl font-bold text-accent mb-4">60+ Seats</p>
                <p className="text-muted-foreground text-lg mb-6">
                  Our dining area can accommodate groups of all sizes
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-accent">15+</p>
                    <p className="text-sm text-muted-foreground">Tables</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-accent">4</p>
                    <p className="text-sm text-muted-foreground">Private Booths</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-accent">8</p>
                    <p className="text-sm text-muted-foreground">Bar Stools</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-accent">2</p>
                    <p className="text-sm text-muted-foreground">Outdoor Tables</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Dining;
