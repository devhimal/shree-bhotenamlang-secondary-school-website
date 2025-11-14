import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";

const Management = () => {
  const committeeMembers = [
    { name: "Hari Prasad Gautam", position: "Chairperson", background: "Community Leader" },
    { name: "Ram Prasad Sharma", position: "Member Secretary (Principal)", background: "Educational Administrator" },
    { name: "Devi Kumari Rai", position: "Vice Chairperson", background: "Local Government Representative" },
    { name: "Narayan Bahadur Thapa", position: "Treasurer", background: "Business Owner" },
    { name: "Dr. Keshav Sharma", position: "Member", background: "Medical Professional" },
    { name: "Prem Bahadur Gurung", position: "Member", background: "Social Worker" },
    { name: "Kamala Devi Poudel", position: "Member", background: "Parent Representative" },
    { name: "Raju Kumar Adhikari", position: "Member", background: "Teacher Representative" },
    { name: "Sushila Tamang", position: "Member", background: "Community Member" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <section className="py-16 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">School Management Committee</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our management committee comprises dedicated individuals from diverse backgrounds, working together to ensure the school's success
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto">
            <Card className="mb-12 border-2 bg-muted/50">
              <CardHeader>
                <CardTitle className="text-2xl">About the Committee</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  The School Management Committee (SMC) plays a crucial role in the governance and development of Shree Bhotenamlang Secondary School. The committee is responsible for overseeing school operations, financial management, infrastructure development, and ensuring quality education delivery.
                </p>
                <p>
                  Our SMC members bring diverse expertise and perspectives, representing various stakeholders including the local community, parents, teachers, and local government. They meet regularly to discuss school matters and make strategic decisions for the institution's growth and improvement.
                </p>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mb-8">Committee Members</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {committeeMembers.map((member, index) => (
                <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="p-4 rounded-full bg-primary/10">
                        <Users className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{member.name}</CardTitle>
                        <Badge className="mb-2">{member.position}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div>
                      <span className="font-semibold text-sm">Background: </span>
                      <span className="text-muted-foreground text-sm">{member.background}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="mt-12 border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Key Responsibilities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Overseeing overall school management and operations</li>
                  <li>Approving annual budget and monitoring financial expenditures</li>
                  <li>Ensuring quality education and teacher performance</li>
                  <li>Infrastructure development and maintenance</li>
                  <li>Policy formulation and implementation</li>
                  <li>Community engagement and stakeholder coordination</li>
                  <li>Reviewing and approving scholarship allocations</li>
                  <li>Ensuring compliance with educational regulations</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Management;
