import { DepartmentData, EconomicData, WeatherData, SectorData } from "./types";

export const DEPARTMENTS: DepartmentData[] = [
  { name: "Alibori",     population: 1018702, superficie: 26242, capital: "Kandi" },
  { name: "Atakora",    population: 886000,  superficie: 20459, capital: "Natitingou" },
  { name: "Atlantique", population: 1533983, superficie: 3233,  capital: "Ouidah" },
  { name: "Borgou",     population: 1214640, superficie: 25856, capital: "Parakou" },
  { name: "Collines",   population: 760000,  superficie: 13931, capital: "Savalou" },
  { name: "Couffo",     population: 824000,  superficie: 2404,  capital: "Aplahoué" },
  { name: "Donga",      population: 590000,  superficie: 11126, capital: "Djougou" },
  { name: "Littoral",   population: 1100000, superficie: 79,    capital: "Cotonou" },
  { name: "Mono",       population: 560000,  superficie: 1396,  capital: "Lokossa" },
  { name: "Ouémé",      population: 1100000, superficie: 1281,  capital: "Porto-Novo" },
  { name: "Plateau",    population: 624000,  superficie: 1865,  capital: "Pobè" },
  { name: "Zou",        population: 851000,  superficie: 5243,  capital: "Abomey" },
];

export const ECONOMIC_DATA: EconomicData[] = [
  { year: 2018, pib: 6700,  croissance: 6.7, inflation: 0.8  },
  { year: 2019, pib: 7100,  croissance: 6.9, inflation: -0.9 },
  { year: 2020, pib: 7300,  croissance: 3.8, inflation: 3.0  },
  { year: 2021, pib: 7900,  croissance: 7.2, inflation: 1.7  },
  { year: 2022, pib: 8500,  croissance: 6.3, inflation: 1.4  },
  { year: 2023, pib: 9100,  croissance: 6.4, inflation: 2.8  },
  { year: 2024, pib: 9800,  croissance: 6.8, inflation: 2.1  },
  { year: 2025, pib: 10500, croissance: 7.1, inflation: 1.9  },
];

export const WEATHER_COTONOU: WeatherData[] = [
  { month: "Jan", tempMin: 23, tempMax: 31, precipitations: 28  },
  { month: "Fév", tempMin: 25, tempMax: 33, precipitations: 40  },
  { month: "Mar", tempMin: 26, tempMax: 33, precipitations: 105 },
  { month: "Avr", tempMin: 26, tempMax: 32, precipitations: 140 },
  { month: "Mai", tempMin: 25, tempMax: 31, precipitations: 240 },
  { month: "Jun", tempMin: 23, tempMax: 29, precipitations: 310 },
  { month: "Jul", tempMin: 22, tempMax: 27, precipitations: 80  },
  { month: "Aoû", tempMin: 22, tempMax: 27, precipitations: 40  },
  { month: "Sep", tempMin: 23, tempMax: 28, precipitations: 100 },
  { month: "Oct", tempMin: 23, tempMax: 30, precipitations: 155 },
  { month: "Nov", tempMin: 24, tempMax: 31, precipitations: 55  },
  { month: "Déc", tempMin: 23, tempMax: 31, precipitations: 18  },
];

export const GDP_SECTORS: SectorData[] = [
  { sector: "Agriculture", value: 24.5, color: "#008751" },
  { sector: "Commerce",    value: 18.2, color: "#FCD116" },
  { sector: "BTP",         value: 12.1, color: "#E8112D" },
  { sector: "Transport",   value: 9.8,  color: "#1a56a0" },
  { sector: "Industrie",   value: 8.4,  color: "#7c3aed" },
  { sector: "Services",    value: 15.6, color: "#0891b2" },
  { sector: "Autres",      value: 11.4, color: "#94a3b8" },
];

export const STATS_OVERVIEW = {
  population:      14400000,
  superficie:      114763,
  pibActuel:       10500,
  tauxCroissance:  7.1,
  departements:    12,
  communes:        77,
};
