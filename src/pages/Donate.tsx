import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Building, BookOpen, Users, Laptop } from "lucide-react";
import { Button } from "@/components/ui/button";

const Donate = () => {
  const donationAreas = [
    {
      icon: BookOpen,
      title: "Library Development",
      description: "Help us expand our library with new books, digital resources, and reading materials",
      impact: "Your donation helps provide access to knowledge for 500+ students",
    },
    {
      icon: Laptop,
      title: "Computer Lab Enhancement",
      description: "Support our effort to upgrade computer equipment and provide better technology education",
      impact: "Enable students to develop essential digital skills for the modern world",
    },
    {
      icon: Building,
      title: "Infrastructure Development",
      description: "Contribute to building maintenance, classroom upgrades, and facility improvements",
      impact: "Create a better learning environment for current and future students",
    },
    {
      icon: Users,
      title: "Student Scholarship Fund",
      description: "Support deserving students from economically disadvantaged backgrounds",
      impact: "Enable talented students to continue their education without financial barriers",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <section className="py-16 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
          <div className="container mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-primary/20">
                <Heart className="h-16 w-16 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Support Our School</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Your generous contribution helps us provide quality education and better facilities to our students
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto">
            <Card className="mb-12 border-2 bg-muted/50">
              <CardHeader>
                <CardTitle className="text-2xl">Why Your Donation Matters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  Shree Bhotenamlang Secondary School has been serving our community for over 25 years, providing quality education to children from various socio-economic backgrounds. Your donation helps us maintain and improve our educational standards, infrastructure, and support services.
                </p>
                <p>
                  Every contribution, regardless of size, makes a significant difference in the lives of our students. Your generosity enables us to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide scholarships to deserving students</li>
                  <li>Upgrade educational facilities and equipment</li>
                  <li>Organize educational programs and extracurricular activities</li>
                  <li>Support teacher training and development</li>
                  <li>Maintain and improve school infrastructure</li>
                </ul>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mb-8">Areas Where You Can Contribute</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {donationAreas.map((area, index) => (
                <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-3 rounded-lg bg-primary/10">
                        <area.icon className="h-8 w-8 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{area.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base">{area.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="p-4 bg-secondary/10 rounded-lg">
                      <p className="text-sm font-semibold text-secondary">Impact: {area.impact}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">Bank Details</CardTitle>
                  <CardDescription>For direct bank transfers</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <span className="font-semibold">Bank Name:</span>
                    <p className="text-muted-foreground">Nepal Bank Limited</p>
                  </div>
                  <div>
                    <span className="font-semibold">Account Name:</span>
                    <p className="text-muted-foreground">Shree Bhotenamlang Secondary School</p>
                  </div>
                  <div>
                    <span className="font-semibold">Account Number:</span>
                    <p className="text-muted-foreground">XXXX-XXXX-XXXX-XXXX</p>
                  </div>
                  <div>
                    <span className="font-semibold">Branch:</span>
                    <p className="text-muted-foreground">Bhotenamlang Branch</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">Contact for Donations</CardTitle>
                  <CardDescription>Get in touch with us</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    For more information about donation opportunities or to discuss specific projects you'd like to support, please contact our administration office.
                  </p>
                  <div className="space-y-2">
                    <div>
                      <span className="font-semibold">Phone:</span>
                      <p className="text-muted-foreground">+977-XXX-XXXXXX</p>
                    </div>
                    <div>
                      <span className="font-semibold">Email:</span>
                      <p className="text-muted-foreground">info@bhotenamlang.edu.np</p>
                    </div>
                  </div>
                  <Button className="w-full mt-4">Contact Us</Button>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-8 border-2 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-2xl">Tax Deductibility</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Shree Bhotenamlang Secondary School is registered as a non-profit educational institution. Donations made to our school may be eligible for tax deductions as per Nepal's Income Tax Act. Please consult with your tax advisor for specific details and keep your donation receipt for tax purposes.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Donate;
