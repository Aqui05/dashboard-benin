export interface DepartmentData {
  name: string;
  population: number;
  superficie: number;
  capital: string;
}

export interface EconomicData {
  year: number;
  pib: number;
  croissance: number;
  inflation: number;
}

export interface WeatherData {
  month: string;
  tempMin: number;
  tempMax: number;
  precipitations: number;
}

export interface SectorData {
  sector: string;
  value: number;
  color: string;
}
