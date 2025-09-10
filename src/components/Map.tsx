import React from 'react';
import { busStations } from '@/data/busStations';
import { useLanguage } from '@/context/LanguageContext';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bus, Users, MapPin, Route } from 'lucide-react';

// Bus routes data (connecting major stations)
const busRoutes = [
  { 
    id: 1, 
    name: 'Ludhiana ↔ Amritsar Express',
    stations: ['Ludhiana', 'Amritsar'],
    frequency: '15 mins',
    color: '#f97316'
  },
  { 
    id: 2, 
    name: 'Amritsar ↔ Jalandhar Local',
    stations: ['Amritsar', 'Jalandhar'],
    frequency: '20 mins',
    color: '#f97316'
  },
  { 
    id: 3, 
    name: 'Jalandhar ↔ Ludhiana Route',
    stations: ['Jalandhar', 'Ludhiana'],
    frequency: '10 mins',
    color: '#f97316'
  },
  { 
    id: 4, 
    name: 'Ludhiana ↔ Patiala Highway',
    stations: ['Ludhiana', 'Patiala'],
    frequency: '25 mins',
    color: '#f97316'
  },
  { 
    id: 5, 
    name: 'Patiala ↔ Bathinda Route',
    stations: ['Patiala', 'Bathinda'],
    frequency: '30 mins',
    color: '#f97316'
  },
];

const Map: React.FC = () => {
  const { language } = useLanguage();

  const getCrowdLevelText = (level: string) => {
    const levels = {
      high: language === 'en' ? 'High' : 'ਉੱਚਾ',
      medium: language === 'en' ? 'Medium' : 'ਮੱਧਮ', 
      low: language === 'en' ? 'Low' : 'ਨੀਵਾਂ'
    };
    return levels[level as keyof typeof levels] || level;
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
    <div className="w-full space-y-8">
      {/* Punjab Bus Routes Map */}
      <div className="relative bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-8 border-2 border-orange-200">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/10 to-orange-600/10 rounded-lg"></div>
        <div className="relative z-10">
          <div className="text-center mb-6">
            <h4 className="text-2xl font-bold text-primary mb-2">
              {language === 'en' ? 'Punjab Bus Network' : 'ਪੰਜਾਬ ਬੱਸ ਨੈੱਟਵਰਕ'}
            </h4>
            <p className="text-muted-foreground">
              {language === 'en' ? 'Interactive route network visualization' : 'ਇੰਟਰਐਕਟਿਵ ਰੂਟ ਨੈੱਟਵਰਕ ਵਿਜ਼ੂਅਲਾਈਜ਼ੇਸ਼ਨ'}
            </p>
          </div>

          {/* Bus Routes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {busRoutes.map((route) => (
              <Card key={route.id} className="bg-white/80 backdrop-blur-sm shadow-soft hover:shadow-orange transition-all">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-2 text-sm">
                    <Route className="h-4 w-4 text-primary" />
                    <span>{route.name}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        {language === 'en' ? 'Frequency:' : 'ਬਾਰੰਬਾਰਤਾ:'}
                      </span>
                      <span className="font-semibold text-primary">{route.frequency}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {route.stations.map((station, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {station}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Bus Stations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {busStations.map((station) => (
              <Card key={station.id} className="bg-white/90 backdrop-blur-sm shadow-soft hover:shadow-orange transition-all">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      <span className="text-sm">
                        {language === 'en' ? station.name_en : station.name_pa}
                      </span>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {language === 'en' ? 'Crowd Level:' : 'ਭੀੜ ਦਾ ਪੱਧਰ:'}
                      </span>
                      <Badge variant={getCrowdLevelColor(station.crowdLevel) as any} className="text-xs">
                        {getCrowdLevelText(station.crowdLevel)}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {language === 'en' ? 'Available Seats:' : 'ਉਪਲਬਧ ਸੀਟਾਂ:'}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3 text-success" />
                        <span className="text-xs font-semibold text-success">{station.availableSeats}</span>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <span>Lat: {station.lat}, Lng: {station.lng}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;