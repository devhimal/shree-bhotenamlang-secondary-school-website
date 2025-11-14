import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User } from "lucide-react";

const Staff = () => {
  const staffMembers = [
    { name: "Ram Prasad Sharma", position: "Principal", qualification: "M.Ed.", subject: "Educational Administration" },
    { name: "Sita Kumari Thapa", position: "Vice Principal", qualification: "M.A. in English", subject: "English" },
    { name: "Krishna Bahadur Rai", position: "Senior Teacher", qualification: "M.Sc. in Mathematics", subject: "Mathematics" },
    { name: "Gita Devi Gurung", position: "Senior Teacher", qualification: "M.Sc. in Physics", subject: "Science" },
    { name: "Rajesh Kumar Poudel", position: "Teacher", qualification: "B.Ed.", subject: "Social Studies" },
    { name: "Anita Sharma", position: "Teacher", qualification: "B.Sc., B.Ed.", subject: "Mathematics" },
    { name: "Prakash Adhikari", position: "Teacher", qualification: "M.A. in Nepali", subject: "Nepali" },
    { name: "Sunita Tamang", position: "Teacher", qualification: "B.Sc., B.Ed.", subject: "Science" },
    { name: "Mohan Karki", position: "Teacher", qualification: "B.A., B.Ed.", subject: "English" },
    { name: "Laxmi Rai", position: "Teacher", qualification: "B.Ed.", subject: "Primary Level" },
    { name: "Deepak Thapa", position: "Computer Teacher", qualification: "BCA", subject: "Computer Science" },
    { name: "Sapana Limbu", position: "Teacher", qualification: "B.Ed.", subject: "Primary Level" },
  ];

  const supportStaff = [
    { name: "Bishnu Prasad Oli", position: "Administrative Officer" },
    { name: "Kamala Devi Sharma", position: "Account Officer" },
    { name: "Raju Maharjan", position: "Lab Assistant" },
    { name: "Nirmala Gurung", position: "Librarian" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <section className="py-16 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Dedicated Staff</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Meet our team of qualified and experienced educators committed to nurturing young minds
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold mb-8">Teaching Staff</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {staffMembers.map((staff, index) => (
                <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="p-4 rounded-full bg-primary/10">
                        <User className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1">{staff.name}</CardTitle>
                        <Badge variant="outline">{staff.position}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div>
                      <span className="font-semibold text-sm">Qualification: </span>
                      <span className="text-muted-foreground text-sm">{staff.qualification}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-sm">Subject: </span>
                      <span className="text-muted-foreground text-sm">{staff.subject}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <h2 className="text-3xl font-bold mb-8 mt-16">Support Staff</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {supportStaff.map((staff, index) => (
                <Card key={index} className="border-2">
                  <CardHeader>
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="p-4 rounded-full bg-secondary/10">
                        <User className="h-8 w-8 text-secondary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg mb-2">{staff.name}</CardTitle>
                        <Badge variant="secondary">{staff.position}</Badge>
                      </div>
                    </div>
                  </CardHeader>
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

export default Staff;
