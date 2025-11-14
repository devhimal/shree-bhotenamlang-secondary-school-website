import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flag } from "lucide-react";

const Houses = () => {
  const houses = [
    {
      name: "Sagarmatha House",
      color: "Blue",
      motto: "Aim High, Reach Higher",
      description: "Named after the world's highest peak, Sagarmatha House embodies ambition, perseverance, and the spirit of reaching new heights.",
      values: ["Excellence", "Determination", "Leadership"],
      bgColor: "bg-blue-100 dark:bg-blue-950",
      borderColor: "border-blue-500",
    },
    {
      name: "Annapurna House",
      color: "Green",
      motto: "Unity in Diversity",
      description: "Inspired by the majestic Annapurna range, this house represents harmony, natural beauty, and collective strength.",
      values: ["Teamwork", "Respect", "Environmental Awareness"],
      bgColor: "bg-green-100 dark:bg-green-950",
      borderColor: "border-green-500",
    },
    {
      name: "Manaslu House",
      color: "Red",
      motto: "Courage and Honor",
      description: "Taking its name from the 'Mountain of Spirit', Manaslu House champions bravery, integrity, and unwavering spirit.",
      values: ["Courage", "Integrity", "Resilience"],
      bgColor: "bg-red-100 dark:bg-red-950",
      borderColor: "border-red-500",
    },
    {
      name: "Kanchenjunga House",
      color: "Yellow",
      motto: "Knowledge is Light",
      description: "Named after the 'Five Treasures of Snow', this house represents wisdom, enlightenment, and academic excellence.",
      values: ["Wisdom", "Innovation", "Academic Excellence"],
      bgColor: "bg-yellow-100 dark:bg-yellow-950",
      borderColor: "border-yellow-500",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <section className="py-16 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">House System</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our house system fosters healthy competition, teamwork, and school spirit among students
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto">
            <Card className="mb-12 border-2 bg-muted/50">
              <CardHeader>
                <CardTitle className="text-2xl">About the House System</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  At Shree Bhotenamlang Secondary School, every student is assigned to one of our four houses upon admission. The house system is designed to promote leadership, teamwork, and healthy competition while fostering a strong sense of belonging and school identity.
                </p>
                <p>
                  Throughout the academic year, houses compete in various inter-house competitions including sports, debates, cultural programs, academic quizzes, and community service projects. Points are awarded for participation and excellence, with the winning house receiving the prestigious House Trophy at the end of the year.
                </p>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mb-8">Our Houses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {houses.map((house, index) => (
                <Card key={index} className={`border-4 ${house.borderColor} hover:shadow-xl transition-shadow ${house.bgColor}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-lg bg-background/80">
                          <Flag className="h-8 w-8" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl">{house.name}</CardTitle>
                          <Badge className="mt-1">{house.color} House</Badge>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-lg font-semibold italic">
                      "{house.motto}"
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{house.description}</p>
                    <div>
                      <h4 className="font-semibold mb-2">Core Values:</h4>
                      <div className="flex flex-wrap gap-2">
                        {house.values.map((value, idx) => (
                          <Badge key={idx} variant="outline">{value}</Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="mt-12 border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Inter-House Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-lg">Academic Competitions</h4>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>Inter-house Quiz Competitions</li>
                      <li>Debate Tournaments</li>
                      <li>Science Exhibitions</li>
                      <li>Essay Writing Contests</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-lg">Sports & Cultural</h4>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>Annual Sports Meet</li>
                      <li>Cultural Programs</li>
                      <li>Music and Dance Competitions</li>
                      <li>Drama and Theater Events</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Houses;
