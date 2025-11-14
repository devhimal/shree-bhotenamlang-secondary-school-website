import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Users } from "lucide-react";

const Scholarships = () => {
  const scholarships = [
    {
      title: "Academic Excellence Scholarship",
      description: "For students scoring 80% or above in annual examinations",
      coverage: "50% tuition fee waiver",
      eligibility: "Grade 6-10 students",
      icon: Award,
    },
    {
      title: "Need-Based Scholarship",
      description: "Supporting students from economically disadvantaged backgrounds",
      coverage: "75% tuition fee waiver",
      eligibility: "All grades, income verification required",
      icon: Users,
    },
    {
      title: "SEE Topper Scholarship",
      description: "Awarded to Grade 10 students with outstanding SEE results",
      coverage: "100% tuition fee waiver for next academic level",
      eligibility: "Grade 10 students scoring 3.6 GPA or above",
      icon: GraduationCap,
    },
    {
      title: "Sports Excellence Scholarship",
      description: "For students representing school at district/national level",
      coverage: "25% tuition fee waiver",
      eligibility: "Students with documented sports achievements",
      icon: Award,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <section className="py-16 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Scholarship Programs</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We believe every child deserves quality education. Our scholarship programs support deserving students in achieving their academic dreams.
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {scholarships.map((scholarship, index) => (
                <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="p-3 rounded-lg bg-primary/10">
                          <scholarship.icon className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle className="text-xl">{scholarship.title}</CardTitle>
                      </div>
                      <Badge variant="secondary" className="ml-2">Active</Badge>
                    </div>
                    <CardDescription className="text-base mt-2">
                      {scholarship.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <span className="font-semibold text-primary">Coverage: </span>
                      <span className="text-muted-foreground">{scholarship.coverage}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-primary">Eligibility: </span>
                      <span className="text-muted-foreground">{scholarship.eligibility}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="mt-12 border-2 bg-muted/50">
              <CardHeader>
                <CardTitle className="text-2xl">Application Process</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">How to Apply:</h3>
                  <ol className="list-decimal list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Obtain the scholarship application form from the school office</li>
                    <li>Submit required documents (academic records, income certificate if applicable)</li>
                    <li>Complete the application form with accurate information</li>
                    <li>Submit the application before the deadline (announced each term)</li>
                    <li>Attend an interview if shortlisted</li>
                  </ol>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    <strong>Note:</strong> Scholarship recipients must maintain the required academic standards to continue receiving the scholarship. For more information, please contact the school administration office.
                  </p>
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

export default Scholarships;
