export type Route = {
    routeId: string;
    vesselType: string;
    fuelType: string;
    year: number;
    ghgIntensity: number;
    fuelConsumption: number; // tonnes
    distanceKm: number;
    totalEmissions: number;
    isBaseline?: boolean;
  };
  