import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Users, Bus } from 'lucide-react';
import { busStations, getCrowdColor } from '@/data/busStations';
import { useLanguage } from '@/context/LanguageContext';
import Map from '@/components/Map';

const Home = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const getCrowdLevelText = (level: string) => {
    return t(`home.${level}`);
  };

  const getCrowdLevelColor = (level: string) => {
    switch (level) {
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-hero">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/punjab-roadways-hero.webp)',
            backgroundBlendMode: 'overlay',
            backgroundColor: 'rgba(255, 255, 255, 0.8)'
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
            {t('branding')}
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
            {t('home.title')}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t('home.subtitle')}
          </p>
          <Link to="/signup">
            <Button size="lg" className="text-lg px-8 py-3 shadow-orange">
              {t('home.getStarted')}
            </Button>
          </Link>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                type="text"
                placeholder={t('home.searchPlaceholder')}
                className="pl-10 pr-4 py-3 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-primary mb-4">
              Punjab Bus Routes & Live Tracking
            </h3>
            <p className="text-lg text-muted-foreground">
              Interactive map showing bus routes, stations, and real-time crowd levels
            </p>
          </div>
          
          <div className="mb-12">
            <Map />
          </div>
        </div>
      </section>

      {/* AI Crowd Estimation Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-primary mb-4">
              {t('home.crowdEstimation')}
            </h3>
            <p className="text-lg text-muted-foreground">
              Real-time crowd levels and available seats at bus stations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {busStations.map((station) => (
              <Card key={station.id} className="shadow-soft hover:shadow-orange transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      <span className="text-lg">
                        {language === 'en' ? station.name_en : station.name_pa}
                      </span>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Crowd Level:</span>
                      <Badge variant={getCrowdLevelColor(station.crowdLevel) as any}>
                        {getCrowdLevelText(station.crowdLevel)}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{t('home.availableSeats')}:</span>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4 text-success" />
                        <span className="font-semibold text-success">{station.availableSeats}</span>
                      </div>
                    </div>
                    <div className="pt-2">
                      <Button variant="outline" size="sm" className="w-full">
                        <Bus className="h-4 w-4 mr-2" />
                        View Routes
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-primary mb-4">
              Why Choose MARGDARSHI?
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center shadow-soft">
              <CardHeader>
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Real-time Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Get live updates on bus locations and arrival times across Punjab
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-soft">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>AI Crowd Estimation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Smart algorithms predict crowd levels and available seats
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-soft">
              <CardHeader>
                <Bus className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Route Optimization</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Find the best routes and connections for your journey
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;