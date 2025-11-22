import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
            <p className="text-lg text-primary-foreground/80">
              Your Daily Dose of Fresh Taste & Good Vibes
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Founded in 2024, Friday Café & Lounge has quickly become Chandigarh's favorite
                destination for food lovers. Located in the heart of Sector 7, we pride ourselves on
                serving quality food and beverages in a cozy, welcoming atmosphere.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Every dish we serve is prepared with the freshest ingredients and a generous helping
                of passion. Our mission is simple: to create memorable experiences through great food,
                exceptional service, and a warm ambiance that makes you feel at home.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">🍽️</div>
                <h3 className="text-xl font-bold mb-3">Quality Ingredients</h3>
                <p className="text-muted-foreground">
                  We source only the freshest, highest-quality ingredients for all our dishes.
                </p>
              </Card>

              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">🏠</div>
                <h3 className="text-xl font-bold mb-3">Cozy Ambiance</h3>
                <p className="text-muted-foreground">
                  Enjoy our comfortable lounge seating and warm atmosphere perfect for any occasion.
                </p>
              </Card>

              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">⭐</div>
                <h3 className="text-xl font-bold mb-3">Best in Sector 7</h3>
                <p className="text-muted-foreground">
                  Recognized as the premier café dining experience in Chandigarh Sector 7.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Special Offer */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <Card className="bg-gradient-to-r from-accent/20 to-accent/10 border-accent p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Student Special!</h2>
              <p className="text-xl mb-2">Flat 10% OFF for Students</p>
              <p className="text-muted-foreground">Show your valid student ID to avail the discount</p>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
