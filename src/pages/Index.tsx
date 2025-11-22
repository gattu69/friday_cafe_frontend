import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-cafe.jpg";
import pizzaImage from "@/assets/gallery-pizza.jpg";
import coffeeImage from "@/assets/gallery-coffee.jpg";
import dessertImage from "@/assets/gallery-dessert.jpg";

const Index = () => {
  const featuredItems = [
    { name: "Gourmet Pizza", image: pizzaImage, price: "₹299 onwards" },
    { name: "Premium Coffee", image: coffeeImage, price: "₹129 onwards" },
    { name: "Decadent Desserts", image: dessertImage, price: "₹119 onwards" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          >
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
          <div className="relative z-10 text-center text-white px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in">
              Friday Café & Lounge
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Your Daily Dose of Fresh Taste & Good Vibes
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8">
                <Link to="/book-table">Reserve a Table</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-accent text-accent bg-black/30 hover:bg-accent hover:text-primary text-lg px-8 backdrop-blur-sm"
              >
                <Link to="/menu">View Menu</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Items */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Featured Favorites</h2>
              <p className="text-muted-foreground text-lg">
                Discover our most popular dishes and beverages
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredItems.map((item, idx) => (
                <Card
                  key={idx}
                  className="overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
                    <p className="text-accent font-semibold text-lg">{item.price}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* About Preview */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-6">Welcome to Friday Café</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Located in the heart of Chandigarh Sector 7, we're your go-to destination for
                exceptional food, premium coffee, and a warm, inviting atmosphere. Since 2024,
                we've been serving fresh, quality meals in a cozy lounge setting perfect for any
                occasion.
              </p>
              <Button asChild variant="outline" size="lg">
                <Link to="/about">Learn More About Us</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">🍽️</div>
                <h3 className="text-xl font-bold mb-3">Fresh Ingredients</h3>
                <p className="text-muted-foreground">
                  Every dish prepared with the finest, freshest ingredients
                </p>
              </Card>

              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">⭐</div>
                <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
                <p className="text-muted-foreground">
                  Best café experience in Chandigarh Sector-7
                </p>
              </Card>

              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">🎵</div>
                <h3 className="text-xl font-bold mb-3">Cozy Ambience</h3>
                <p className="text-muted-foreground">
                  Relax in our comfortable lounge with soft music
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Special Offer */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Student Special!</h2>
            <p className="text-2xl mb-6">Flat 10% OFF for Students</p>
            <p className="text-lg text-primary-foreground/80">
              Show your valid student ID to avail the discount
            </p>
          </div>
        </section>

        {/* Location */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Visit Us Today</h2>
              <p className="text-muted-foreground text-lg">
                Chandigarh, Sector 7 | Open Daily 10 AM - 11 PM
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <Button asChild size="lg" className="w-full md:w-auto mx-auto block">
                <Link to="/contact">Get Directions</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
