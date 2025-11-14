import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, BookOpen, Award, Briefcase } from "lucide-react";

const Opportunities = () => {
  const scholarships = [
    {
      name: "HELP Scholarship",
      description: "Provided by the HELP organization, this scholarship supports around 50 students each year for two years, aiming to assist those in need of financial aid to pursue higher education.",
      requirements: ["Paper 1", "Paper 2", "Paper 3", "Paper 4"],
    },
    {
      name: "CTEVT Scholarship",
      description: "Offered by the Council for Technical Education and Vocational Training, this scholarship aims to support students pursuing technical education and vocational training in various disciplines. It is awarded to 100 students annually.",
      requirements: [
        "Academic transcripts",
        "Recommendation letters",
        "Personal statement",
        "Proof of financial need"
      ],
      deadline: "June 15, 2024",
    },
    {
      name: "Samantha Foundation Scholarship",
      description: "Sponsored by the Samantha Foundation, this scholarship assists underprivileged students in achieving their higher education goals. It supports 75 students each year across various fields of study.",
      requirements: [
        "Completed application form",
        "Academic records",
        "Essay on a given topic",
        "Letters of recommendation"
      ],
      deadline: "July 10, 2024",
    },
    {
      name: "UWC Scholarship",
      description: "The United World Colleges (UWC) Scholarship provides an opportunity for students to attend one of the UWC schools worldwide, focusing on academic excellence and fostering international understanding. Around 50 scholarships are awarded annually.",
      requirements: [
        "Completed UWC application form",
        "School transcripts",
        "Personal essay",
        "Interviews"
      ],
      deadline: "August 1, 2024",
    },
  ];

  const academicPaths = [
    {
      title: "Science Stream (+2)",
      description: "For students interested in medicine, engineering, and technical fields",
      subjects: ["Physics", "Chemistry", "Biology/Mathematics", "English"],
      careers: ["Doctor", "Engineer", "Scientist", "IT Professional"],
    },
    {
      title: "Management Stream (+2)",
      description: "For students interested in business, finance, and management",
      subjects: ["Accountancy", "Economics", "Business Studies", "English"],
      careers: ["Business Manager", "Accountant", "Banker", "Entrepreneur"],
    },
    {
      title: "Humanities Stream (+2)",
      description: "For students interested in social sciences, law, and arts",
      subjects: ["Sociology", "Political Science", "History", "English"],
      careers: ["Civil Servant", "Lawyer", "Social Worker", "Journalist"],
    },
    {
      title: "Technical/Vocational Education",
      description: "Skill-based programs for immediate employment opportunities",
      subjects: ["IT", "Hotel Management", "Agriculture", "Various trades"],
      careers: ["Technician", "Hospitality Professional", "Skilled Worker"],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <section className="py-16 px-4 bg-gradient-to-br from-secondary/20 to-primary/10">
          <div className="container mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-secondary/20">
                <GraduationCap className="h-16 w-16 text-secondary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Post-SEE Opportunities</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Your guide to scholarships and educational pathways after completing SEE
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto">
            {/* Scholarships Section */}
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-8">
                <Award className="h-8 w-8 text-primary" />
                <h2 className="text-3xl font-bold">Available Scholarships</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {scholarships.map((scholarship, index) => (
                  <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <CardTitle className="text-xl flex-1">{scholarship.name}</CardTitle>
                        <Badge className="ml-2">Active</Badge>
                      </div>
                      <CardDescription className="text-base">
                        {scholarship.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-sm">Requirements:</h4>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                          {scholarship.requirements.map((req, idx) => (
                            <li key={idx}>{req}</li>
                          ))}
                        </ul>
                      </div>
                      {scholarship.deadline && (
                        <div className="pt-2 border-t">
                          <span className="font-semibold text-sm">Deadline: </span>
                          <span className="text-muted-foreground text-sm">{scholarship.deadline}</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Academic Paths Section */}
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-8">
                <BookOpen className="h-8 w-8 text-secondary" />
                <h2 className="text-3xl font-bold">Academic Pathways</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {academicPaths.map((path, index) => (
                  <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-xl">{path.title}</CardTitle>
                      <CardDescription className="text-base">{path.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-sm">Main Subjects:</h4>
                        <div className="flex flex-wrap gap-2">
                          {path.subjects.map((subject, idx) => (
                            <Badge key={idx} variant="outline">{subject}</Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-sm">Career Opportunities:</h4>
                        <div className="flex flex-wrap gap-2">
                          {path.careers.map((career, idx) => (
                            <Badge key={idx} variant="secondary">{career}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Guidance Section */}
            <Card className="border-2 bg-muted/50">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Briefcase className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">Career Guidance & Counseling</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Our school provides comprehensive career guidance to help students make informed decisions about their future. We offer:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>One-on-one counseling sessions with experienced counselors</li>
                  <li>Career aptitude tests to identify strengths and interests</li>
                  <li>Information sessions about different academic streams and colleges</li>
                  <li>Scholarship application assistance and guidance</li>
                  <li>Alumni mentorship programs</li>
                  <li>College visit arrangements and admission support</li>
                </ul>
                <div className="pt-4 border-t mt-6">
                  <p className="font-semibold">Contact our Career Counseling Office:</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Available Monday-Friday, 10:00 AM - 4:00 PM | Room No. 12, Administrative Block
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

export default Opportunities;
