import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const menuCategories = [
  {
    title: "Coffee & Beverages",
    icon: "☕",
    items: [
      { name: "Hot Coffee", price: 129 },
      { name: "Cappuccino", price: 159 },
      { name: "Latte", price: 169 },
      { name: "Espresso", price: 149 },
      { name: "Cold Coffee", price: 149 },
      { name: "Mocha", price: 179 },
      { name: "Hot Chocolate", price: 199 },
      { name: "Iced Americano", price: 149 },
      { name: "Lemon Ice Tea", price: 99 },
      { name: "Peach Ice Tea", price: 119 },
    ],
  },
  {
    title: "Pizza",
    icon: "🍕",
    items: [
      { name: "Margherita Pizza", price: 299 },
      { name: "Farmhouse Pizza", price: 399 },
      { name: "Pepperoni Pizza", price: 499 },
      { name: "Paneer Tikka Pizza", price: 429 },
      { name: "Veggie Loaded Pizza", price: 379 },
      { name: "Chicken Tandoori Pizza", price: 499 },
    ],
  },
  {
    title: "Pasta",
    icon: "🍝",
    items: [
      { name: "White Sauce Pasta", price: 259 },
      { name: "Red Sauce Pasta", price: 249 },
      { name: "Pink Sauce Pasta", price: 279 },
      { name: "Chicken Alfredo Pasta", price: 349 },
    ],
  },
  {
    title: "Burgers & Sandwiches",
    icon: "🍔",
    items: [
      { name: "Veg Burger", price: 149 },
      { name: "Cheese Burst Burger", price: 199 },
      { name: "Chicken Burger", price: 229 },
      { name: "Club Sandwich", price: 169 },
      { name: "Grilled Sandwich", price: 149 },
    ],
  },
  {
    title: "Snacks",
    icon: "🍟",
    items: [
      { name: "French Fries", price: 119 },
      { name: "Peri Peri Fries", price: 149 },
      { name: "Nachos & Salsa", price: 199 },
      { name: "Spring Rolls", price: 179 },
      { name: "Garlic Bread", price: 129 },
    ],
  },
  {
    title: "Desserts",
    icon: "🍰",
    items: [
      { name: "Chocolate Lava Cake", price: 179 },
      { name: "Cheesecake", price: 249 },
      { name: "Brownie with Ice Cream", price: 199 },
      { name: "Donuts", price: 119 },
    ],
  },
  {
    title: "Mocktails",
    icon: "🍹",
    items: [
      { name: "Virgin Mojito", price: 149 },
      { name: "Blue Lagoon", price: 179 },
      { name: "Green Apple Mojito", price: 179 },
      { name: "Strawberry Cooler", price: 149 },
    ],
  },
];

const Menu = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Menu</h1>
            <p className="text-lg text-primary-foreground/80">
              Delicious food and drinks crafted with love
            </p>
          </div>
        </section>

        {/* Menu Items */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {menuCategories.map((category, idx) => (
                <Card key={idx} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardHeader className="bg-muted">
                    <CardTitle className="flex items-center space-x-2 text-2xl">
                      <span className="text-3xl">{category.icon}</span>
                      <span>{category.title}</span>
                    </CardTitle>
                    <CardDescription>Freshly prepared just for you</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      {category.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="flex justify-between items-center py-2 border-b border-border last:border-0"
                        >
                          <span className="font-medium">{item.name}</span>
                          <span className="font-bold text-accent">₹{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Menu;
