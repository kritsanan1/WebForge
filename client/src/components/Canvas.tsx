import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";

interface CanvasProps {
  deviceMode: 'desktop' | 'tablet' | 'mobile';
  zoom: number;
  selectedElement: string | null;
  setSelectedElement: (element: string | null) => void;
}

export default function Canvas({ deviceMode, zoom, selectedElement, setSelectedElement }: CanvasProps) {
  const getCanvasWidth = () => {
    switch (deviceMode) {
      case 'desktop': return '1440px';
      case 'tablet': return '768px';
      case 'mobile': return '375px';
      default: return '1440px';
    }
  };

  const templates = [
    {
      id: 1,
      name: "Business Pro",
      description: "Professional business template",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
    },
    {
      id: 2,
      name: "Creative Studio",
      description: "Perfect for creative professionals",
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
    },
    {
      id: 3,
      name: "E-Commerce",
      description: "Complete online store solution",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
    },
    {
      id: 4,
      name: "Blog Minimal",
      description: "Clean and minimal blog design",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
    },
    {
      id: 5,
      name: "Restaurant",
      description: "Perfect for food businesses",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
    },
    {
      id: 6,
      name: "Digital Agency",
      description: "Modern agency showcase",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
    },
  ];

  return (
    <main className="flex-1 flex flex-col bg-slate-100">
      <ScrollArea className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <div 
            className="bg-white rounded-lg shadow-xl overflow-hidden animate-fade-in transition-all duration-300"
            style={{ 
              width: getCanvasWidth(),
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'top center',
              marginBottom: `${(100 - zoom) * 5}px`
            }}
            data-testid="canvas-preview"
          >
            {/* Mockup Website Header */}
            <header className="bg-gradient-to-r from-primary to-secondary text-white">
              <div className="container mx-auto px-6 py-4">
                <nav className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Zap className="w-8 h-8" />
                    <span className="text-xl font-bold">DesignFlow</span>
                  </div>
                  <div className="hidden md:flex items-center space-x-6">
                    <a href="#" className="hover:text-blue-200 transition-colors">Features</a>
                    <a href="#" className="hover:text-blue-200 transition-colors">Pricing</a>
                    <a href="#" className="hover:text-blue-200 transition-colors">About</a>
                    <a href="#" className="hover:text-blue-200 transition-colors">Contact</a>
                  </div>
                  <Button 
                    variant="secondary" 
                    className="bg-white text-primary hover:bg-blue-50"
                    data-testid="button-get-started"
                  >
                    Get Started
                  </Button>
                </nav>
              </div>
            </header>

            {/* Hero Section */}
            <section 
              className="relative bg-gradient-to-b from-slate-50 to-white py-20 cursor-pointer hover:bg-slate-100 transition-colors"
              onClick={() => setSelectedElement('hero')}
              data-testid="section-hero"
            >
              <div className="container mx-auto px-6 text-center">
                <div className="max-w-4xl mx-auto">
                  <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6 animate-slide-up">
                    Build Beautiful Websites
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                      {" "}Without Code
                    </span>
                  </h1>
                  <p className="text-xl text-slate-600 mb-8 animate-slide-up">
                    Create stunning, responsive websites with our intuitive drag-and-drop builder. 
                    No coding experience required.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
                    <Button size="lg" className="shadow-lg" data-testid="button-start-building">
                      Start Building Now
                    </Button>
                    <Button variant="outline" size="lg" data-testid="button-watch-demo">
                      Watch Demo
                    </Button>
                  </div>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white" data-testid="section-features">
              <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-slate-800 mb-4">Powerful Features</h2>
                  <p className="text-xl text-slate-600">Everything you need to create professional websites</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { icon: "layout", title: "Drag & Drop Builder", desc: "Intuitive visual editor that makes website building effortless and fun." },
                    { icon: "smartphone", title: "Mobile Responsive", desc: "Your websites will look perfect on all devices automatically." },
                    { icon: "zap", title: "Lightning Fast", desc: "Optimized for speed and performance out of the box." }
                  ].map((feature, index) => (
                    <div key={index} className="text-center group">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                        <div className="w-8 h-8 bg-primary rounded"></div>
                      </div>
                      <h3 className="text-xl font-semibold text-slate-800 mb-4">{feature.title}</h3>
                      <p className="text-slate-600">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Gallery Section */}
            <section className="py-20 bg-slate-50" data-testid="section-gallery">
              <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-slate-800 mb-4">Beautiful Templates</h2>
                  <p className="text-xl text-slate-600">Choose from our collection of professionally designed templates</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {templates.map((template) => (
                    <div key={template.id} className="group cursor-pointer" data-testid={`template-${template.id}`}>
                      <div className="bg-white rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
                        <img 
                          src={template.image} 
                          alt={template.name}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="p-4">
                          <h3 className="font-semibold text-slate-800 mb-2">{template.name}</h3>
                          <p className="text-sm text-slate-600">{template.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white" data-testid="section-cta">
              <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold mb-6">Ready to Build Your Dream Website?</h2>
                <p className="text-xl mb-8 opacity-90">Join thousands of users who trust our platform</p>
                <Button 
                  variant="secondary" 
                  size="lg" 
                  className="bg-white text-primary shadow-lg hover:bg-blue-50"
                  data-testid="button-get-started-today"
                >
                  Get Started Today
                </Button>
              </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-800 text-white py-12" data-testid="footer">
              <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-8">
                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <Zap className="w-6 h-6" />
                      <span className="text-xl font-bold">DesignFlow</span>
                    </div>
                    <p className="text-slate-400">Building the future of web design, one website at a time.</p>
                  </div>
                  {[
                    { title: "Product", links: ["Features", "Templates", "Pricing"] },
                    { title: "Company", links: ["About", "Careers", "Contact"] },
                    { title: "Support", links: ["Help Center", "Documentation", "Community"] }
                  ].map((column, index) => (
                    <div key={index}>
                      <h4 className="font-semibold mb-4">{column.title}</h4>
                      <ul className="space-y-2 text-slate-400">
                        {column.links.map((link, linkIndex) => (
                          <li key={linkIndex}>
                            <a href="#" className="hover:text-white transition-colors">{link}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
                  <p>&copy; 2024 DesignFlow. All rights reserved.</p>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </ScrollArea>
    </main>
  );
}
