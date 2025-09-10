import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bus, MapPin, Users, Smartphone, Shield, Clock } from 'lucide-react';

const About = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <MapPin className="h-8 w-8 text-primary" />,
      title: "Real-time Tracking",
      description: "Get live updates on bus locations, arrival times, and route changes across all major cities in Punjab."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "AI Crowd Estimation",
      description: "Smart algorithms analyze passenger data to predict crowd levels and available seats in real-time."
    },
    {
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      title: "Bilingual Support",
      description: "Seamless experience in both English and Punjabi to serve all communities across Punjab."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Reliable Service",
      description: "Built with state-of-the-art technology to ensure accurate and dependable transit information."
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "24/7 Availability",
      description: "Access transit information anytime, anywhere with our always-on service platform."
    },
    {
      icon: <Bus className="h-8 w-8 text-primary" />,
      title: "Complete Coverage",
      description: "Comprehensive coverage of all major bus routes and stations throughout Punjab state."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-hero py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            About {t('branding')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Revolutionizing public transportation in Punjab with smart technology, 
            real-time tracking, and AI-powered crowd estimation to make your journey 
            more comfortable and efficient.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                MARGDARSHI aims to transform the public transportation experience in Punjab 
                by providing real-time, accurate, and accessible information to every traveler. 
                We believe that smart technology can make public transit more reliable, 
                efficient, and user-friendly.
              </p>
              <p className="text-lg text-muted-foreground">
                Our bilingual platform ensures that language is never a barrier to accessing 
                essential transit information, serving both English and Punjabi-speaking 
                communities across the state.
              </p>
            </div>
            <div className="bg-gradient-primary rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Why MARGDARSHI?</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Bus className="h-5 w-5 mr-3" />
                  <span>Real-time bus tracking</span>
                </li>
                <li className="flex items-center">
                  <Users className="h-5 w-5 mr-3" />
                  <span>AI-powered crowd estimation</span>
                </li>
                <li className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3" />
                  <span>Comprehensive route coverage</span>
                </li>
                <li className="flex items-center">
                  <Smartphone className="h-5 w-5 mr-3" />
                  <span>Bilingual interface (EN/PA)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Key Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover how MARGDARSHI is making public transportation smarter and more accessible
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-soft hover:shadow-orange transition-shadow">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Making a Difference
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-lg text-muted-foreground">Bus Stations Covered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">1000+</div>
              <div className="text-lg text-muted-foreground">Daily Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-lg text-muted-foreground">Accuracy Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;