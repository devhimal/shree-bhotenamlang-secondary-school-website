import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, Medal } from "lucide-react";

const Toppers = () => {
  const seeToppers2024 = [
    { name: "Anish Kumar Thapa", gpa: "3.95", distinction: "School Topper", house: "Sagarmatha" },
    { name: "Priya Kumari Rai", gpa: "3.90", distinction: "Second Position", house: "Kanchenjunga" },
    { name: "Bibek Gurung", gpa: "3.85", distinction: "Third Position", house: "Manaslu" },
    { name: "Sangita Limbu", gpa: "3.80", distinction: "District Topper - Mathematics", house: "Annapurna" },
    { name: "Rohan Sharma", gpa: "3.80", distinction: "District Topper - Science", house: "Sagarmatha" },
  ];

  const specialAchievements = [
    {
      category: "Academic Excellence",
      students: [
        { name: "Kritika Adhikari", achievement: "National Science Olympiad - Silver Medal", grade: "Grade 9" },
        { name: "Suraj Karki", achievement: "National Mathematics Competition - Bronze Medal", grade: "Grade 10" },
      ],
    },
    {
      category: "Sports Achievement",
      students: [
        { name: "Sandip Rai", achievement: "District Athletics Champion - 100m Sprint", grade: "Grade 9" },
        { name: "Pooja Tamang", achievement: "Regional Volleyball MVP", grade: "Grade 10" },
      ],
    },
    {
      category: "Arts & Culture",
      students: [
        { name: "Aakriti Poudel", achievement: "Inter-School Debate Competition - Champion", grade: "Grade 10" },
        { name: "Bishal Thapa", achievement: "Regional Art Competition - First Prize", grade: "Grade 8" },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <section className="py-16 px-4 bg-gradient-to-br from-achievement/20 to-primary/10">
          <div className="container mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-achievement/20">
                <Trophy className="h-16 w-16 text-achievement" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Achievers</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Celebrating the outstanding achievements of our talented students
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto">
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Trophy className="h-8 w-8 text-achievement" />
                <h2 className="text-3xl font-bold">SEE Toppers 2024</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {seeToppers2024.map((student, index) => (
                  <Card key={index} className="border-2 border-achievement/30 hover:shadow-xl transition-shadow relative overflow-hidden">
                    {index < 3 && (
                      <div className="absolute top-0 right-0">
                        <div className={`p-2 ${index === 0 ? 'bg-achievement' : index === 1 ? 'bg-secondary' : 'bg-primary'} text-white rounded-bl-lg`}>
                          <Medal className="h-6 w-6" />
                        </div>
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-xl">{student.name}</CardTitle>
                      <div className="flex gap-2 flex-wrap mt-2">
                        <Badge className="bg-achievement text-white">GPA: {student.gpa}</Badge>
                        <Badge variant="outline">{student.house} House</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground font-semibold">{student.distinction}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <Award className="h-8 w-8 text-primary" />
                <h2 className="text-3xl font-bold">Special Achievements</h2>
              </div>
              
              {specialAchievements.map((category, catIndex) => (
                <div key={catIndex} className="mb-10">
                  <h3 className="text-2xl font-semibold mb-4 text-primary">{category.category}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {category.students.map((student, index) => (
                      <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <CardTitle className="text-lg mb-2">{student.name}</CardTitle>
                              <Badge variant="secondary">{student.grade}</Badge>
                            </div>
                            <Award className="h-6 w-6 text-primary" />
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground">{student.achievement}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <Card className="mt-12 border-2 bg-muted/50">
              <CardHeader>
                <CardTitle className="text-2xl">Recognition Program</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  At Shree Bhotenamlang Secondary School, we believe in recognizing and celebrating excellence in all its forms. Our recognition program honors students who demonstrate outstanding performance in academics, sports, arts, leadership, and community service.
                </p>
                <p>
                  Students featured here serve as inspiration to their peers and exemplify the values and standards we uphold at our institution. We are immensely proud of their achievements and continue to support their future endeavors.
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

export default Toppers;
