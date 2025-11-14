import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Shree Bhotenamlang Secondary School</h3>
            <p className="text-sm opacity-90">
              Committed to providing quality education and shaping future leaders of Nepal.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Bhotenamlang, Nepal</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+977-XXX-XXXXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@bhotenamlang.edu.np</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <div className="hover:underline cursor-pointer">Admission Information</div>
              <div className="hover:underline cursor-pointer">Academic Calendar</div>
              <div className="hover:underline cursor-pointer">News & Events</div>
              <div className="hover:underline cursor-pointer">Contact</div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm opacity-90">
          © {new Date().getFullYear()} Shree Bhotenamlang Secondary School. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
