import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, BookOpen } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <section className="py-16 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
          <div className="container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">About Our School</h1>
            <p className="text-xl text-center text-muted-foreground max-w-3xl mx-auto">
              Shree Bhotenamlang Secondary School has been a cornerstone of quality education in our community for over 25 years.
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Target className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>Our Mission</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    To provide comprehensive, quality education that empowers students to become responsible citizens and leaders in their communities.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-secondary/10">
                      <Eye className="h-8 w-8 text-secondary" />
                    </div>
                    <CardTitle>Our Vision</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    To be recognized as a leading educational institution that fosters academic excellence, character development, and social responsibility.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-achievement/10">
                      <BookOpen className="h-8 w-8 text-achievement" />
                    </div>
                    <CardTitle>Our Values</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Excellence, Integrity, Respect, Innovation, and Community - these principles guide everything we do.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="max-w-4xl mx-auto space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">Our History</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Established in 1998, Shree Bhotenamlang Secondary School began with a vision to provide accessible, quality education to the children of Bhotenamlang and surrounding areas. Over the past 25 years, we have grown from a small community school to a well-respected educational institution, serving over 500 students from grades 1 to 10.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Academic Excellence</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our school has consistently maintained a high SEE (Secondary Education Examination) pass rate, with many of our students achieving distinction and gaining admission to top higher secondary schools and colleges across Nepal. We offer a comprehensive curriculum aligned with national standards, supplemented with co-curricular activities that foster holistic development.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Facilities</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our campus features modern classrooms, a well-equipped science laboratory, computer lab, library with over 5,000 books, sports facilities including a playground and indoor games area, and a dedicated space for cultural activities. We continuously invest in upgrading our infrastructure to provide the best learning environment for our students.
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

export default About;
