import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroCafe from "@/assets/hero-cafe.jpg";
import diningArea from "@/assets/dining-area.jpg";
import galleryPizza from "@/assets/gallery-pizza.jpg";
import galleryCoffee from "@/assets/gallery-coffee.jpg";
import galleryDessert from "@/assets/gallery-dessert.jpg";
import galleryMocktail from "@/assets/gallery-mocktail.jpg";

const Gallery = () => {
  const images = [
    { src: heroCafe, alt: "Café Interior", category: "Interior" },
    { src: diningArea, alt: "Dining Area", category: "Interior" },
    { src: galleryPizza, alt: "Gourmet Pizza", category: "Food" },
    { src: galleryCoffee, alt: "Cappuccino", category: "Beverages" },
    { src: galleryDessert, alt: "Chocolate Lava Cake", category: "Desserts" },
    { src: galleryMocktail, alt: "Fresh Mocktail", category: "Beverages" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
            <p className="text-lg text-primary-foreground/80">
              A glimpse into our café experience
            </p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((image, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <p className="text-sm font-medium text-accent mb-1">{image.category}</p>
                      <h3 className="text-xl font-bold">{image.alt}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Instagram Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Follow Us on Instagram</h2>
            <p className="text-muted-foreground mb-8">
              Share your Friday Café moments with #FridayCafeChandigarh
            </p>
            <div className="text-6xl mb-4">📸</div>
            <p className="text-accent font-semibold text-lg">@fridaycafelounge</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;
