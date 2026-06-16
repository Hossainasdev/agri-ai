// API Market Integration for Agricultural Data
const APIMARKET_API_URL = "https://api.apimarket.io/api";

export interface ApiMarketResponse {
  success: boolean;
  data?: any;
  error?: string;
}

export interface MarketPrice {
  commodity: string;
  price: number;
  unit: string;
  market: string;
  date: string;
  state: string;
}

export interface WeatherData {
  location: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  date: string;
  forecast: string[];
}

export function getApiMarketApiKey(): string | null {
  return import.meta.env.VITE_APIMARKET_API_KEY || null;
}

export async function getMarketPrices(
  commodity?: string,
  state?: string
): Promise<MarketPrice[]> {
  const apiKey = getApiMarketApiKey();
  
  if (!apiKey) {
    throw new Error("API Market API key not configured");
  }

  try {
    // This is a placeholder - actual API Market endpoints would need to be documented
    const url = new URL(`${APIMARKET_API_URL}/market-prices`);
    url.searchParams.append("apikey", apiKey);
    
    if (commodity) {
      url.searchParams.append("commodity", commodity);
    }
    if (state) {
      url.searchParams.append("state", state);
    }

    const response = await fetch(url.toString());
    
    if (!response.ok) {
      throw new Error(`API Market error: ${response.status}`);
    }

    const data: ApiMarketResponse = await response.json();
    return data.data || [];
  } catch (error) {
    console.error("Error fetching market prices:", error);
    throw error;
  }
}

export async function getWeatherData(
  location: string
): Promise<WeatherData> {
  const apiKey = getApiMarketApiKey();
  
  if (!apiKey) {
    throw new Error("API Market API key not configured");
  }

  try {
    // This is a placeholder - actual API Market endpoints would need to be documented
    const url = new URL(`${APIMARKET_API_URL}/weather`);
    url.searchParams.append("apikey", apiKey);
    url.searchParams.append("location", location);

    const response = await fetch(url.toString());
    
    if (!response.ok) {
      throw new Error(`API Market error: ${response.status}`);
    }

    const data: ApiMarketResponse = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
}

export async function getCropPrices(
  crop: string
): Promise<MarketPrice[]> {
  return getMarketPrices(crop);
}
