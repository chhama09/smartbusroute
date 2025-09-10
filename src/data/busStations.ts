export const busStations = [
  { 
    id: 1, 
    name_en: "Ludhiana Bus Station", 
    name_pa: "ਲੁਧਿਆਣਾ ਬੱਸ ਸਟੇਸ਼ਨ", 
    lat: 30.9, 
    lng: 75.85,
    crowdLevel: "medium",
    availableSeats: 45
  },
  { 
    id: 2, 
    name_en: "Amritsar Bus Station", 
    name_pa: "ਅੰਮ੍ਰਿਤਸਰ ਬੱਸ ਸਟੇਸ਼ਨ", 
    lat: 31.63, 
    lng: 74.87,
    crowdLevel: "high",
    availableSeats: 12
  },
  { 
    id: 3, 
    name_en: "Jalandhar Bus Station", 
    name_pa: "ਜਲੰਧਰ ਬੱਸ ਸਟੇਸ਼ਨ", 
    lat: 31.32, 
    lng: 75.58,
    crowdLevel: "low",
    availableSeats: 78
  },
  { 
    id: 4, 
    name_en: "Patiala Bus Station", 
    name_pa: "ਪਟਿਆਲਾ ਬੱਸ ਸਟੇਸ਼ਨ", 
    lat: 30.33, 
    lng: 76.40,
    crowdLevel: "medium",
    availableSeats: 34
  },
  { 
    id: 5, 
    name_en: "Bathinda Bus Station", 
    name_pa: "ਬਠਿੰਡਾ ਬੱਸ ਸਟੇਸ਼ਨ", 
    lat: 30.21, 
    lng: 74.95,
    crowdLevel: "low",
    availableSeats: 89
  }
];

export type CrowdLevel = "high" | "medium" | "low";

export const getCrowdColor = (level: CrowdLevel): string => {
  switch (level) {
    case "high": return "hsl(0 84% 60%)";
    case "medium": return "hsl(38 92% 50%)";
    case "low": return "hsl(142 71% 45%)";
    default: return "hsl(16 84% 59%)";
  }
};