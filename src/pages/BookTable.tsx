import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Calendar, Loader2 } from "lucide-react";

const BookTable = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact_number: "",
    email_address: "",
    date: "",
    time: "",
    selected_table: "",
    special_request: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
    "9:00 PM",
    "10:00 PM",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validation
    if (!formData.name || !formData.contact_number || !formData.date || !formData.time || !formData.selected_table) {
      toast.error("Please fill in all required fields");
      setIsSubmitting(false);
      return;
    }

    // Phone validation
    if (formData.contact_number.length < 10 || !/^\d+$/.test(formData.contact_number)) {
      toast.error("Please enter a valid phone number");
      setIsSubmitting(false);
      return;
    }

    try {
      // Prepare query parameters
      const params = new URLSearchParams({
        name: formData.name,
        contact_number: formData.contact_number,
        email_address: formData.email_address,
        date: formData.date,
        time: formData.time,
        selected_table: formData.selected_table,
        special_request: formData.special_request || "No special requests"
      });

      // Send request to the backend
      const response = await fetch(`https://friday-cafe-backend.vercel.app/send-email?${params.toString()}`, {
        method: 'POST',
        headers: {
          'accept': 'application/json',
        },
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Table booked successfully! We've sent a confirmation to your email.", {
          description: `Booking for table ${formData.selected_table} on ${formData.date} at ${formData.time}`,
        });

        // Reset form
        setFormData({
          name: "",
          contact_number: "",
          email_address: "",
          date: "",
          time: "",
          selected_table: "",
          special_request: ""
        });
      } else {
        throw new Error(data.message || 'Failed to book table');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error("Failed to book table. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-accent" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Book a Table</h1>
            <p className="text-lg text-primary-foreground/80">
              Reserve your spot at Friday Café & Lounge
            </p>
          </div>
        </section>

        {/* Booking Form */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <Card className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="contact_number">
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="contact_number"
                      name="contact_number"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.contact_number}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email_address">Email Address</Label>
                    <Input
                      id="email_address"
                      name="email_address"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email_address}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Date and Time */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="date">
                        Date <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time">
                        Time <span className="text-destructive">*</span>
                      </Label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        required
                      >
                        <option value="">Select time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Table Number */}
                  <div className="space-y-2">
                    <Label htmlFor="selected_table">
                      Table Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="selected_table"
                      name="selected_table"
                      type="text"
                      placeholder="Enter table number"
                      value={formData.selected_table}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Special Request */}
                  <div className="space-y-2">
                    <Label htmlFor="special_request">Special Requests</Label>
                    <Textarea
                      id="special_request"
                      name="special_request"
                      placeholder="Any special requests or notes?"
                      value={formData.special_request}
                      onChange={handleChange}
                      rows={3}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full mt-6" 
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Booking...
                      </>
                    ) : (
                      'Book Table'
                    )}
                  </Button>
                </form>
              </Card>

              {/* Info Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3">📞 Need Help?</h3>
                  <p className="text-muted-foreground mb-2">Call us directly:</p>
                  <p className="font-semibold text-accent">+91-7048991901</p>
                </Card>

                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3">⏰ Opening Hours</h3>
                  <p className="text-muted-foreground mb-2">Every Day</p>
                  <p className="font-semibold">10:00 AM - 11:00 PM</p>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BookTable;
