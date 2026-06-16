// AgriMarket (AGMARKNET) Integration for Indian Agricultural Market Prices
const AGMARKNET_BASE_URL = "https://agmarknet.gov.in";

export interface AgriMarketPrice {
  commodity: string;
  variety: string;
  grade: string;
  market: string;
  state: string;
  district: string;
  price: number;
  unit: string;
  date: string;
  arrival: number;
}

export interface AgriMarketResponse {
  success: boolean;
  data?: AgriMarketPrice[];
  error?: string;
}

export async function getAgriMarketPrices(
  commodity?: string,
  state?: string,
  market?: string
): Promise<AgriMarketPrice[]> {
  try {
    // AGMARKNET doesn't provide a public API, so we'll create a service that can
    // be used with a proxy or web scraping solution
    // For now, this is a placeholder that returns mock data
    
    const mockPrices: AgriMarketPrice[] = [
      {
        commodity: "Wheat",
        variety: "Sharbati",
        grade: "A",
        market: "Delhi",
        state: "Delhi",
        district: "Central Delhi",
        price: 2275,
        unit: "Quintal",
        date: new Date().toISOString().split('T')[0],
        arrival: 1500
      },
      {
        commodity: "Rice",
        variety: "Basmati",
        grade: "A",
        market: "Karnal",
        state: "Haryana",
        district: "Karnal",
        price: 3450,
        unit: "Quintal",
        date: new Date().toISOString().split('T')[0],
        arrival: 800
      },
      {
        commodity: "Maize",
        variety: "Yellow",
        grade: "B",
        market: "Nashik",
        state: "Maharashtra",
        district: "Nashik",
        price: 1850,
        unit: "Quintal",
        date: new Date().toISOString().split('T')[0],
        arrival: 1200
      }
    ];

    if (commodity) {
      return mockPrices.filter(p => 
        p.commodity.toLowerCase().includes(commodity.toLowerCase())
      );
    }
    
    if (state) {
      return mockPrices.filter(p => 
        p.state.toLowerCase().includes(state.toLowerCase())
      );
    }

    return mockPrices;
  } catch (error) {
    console.error("Error fetching AgriMarket prices:", error);
    throw error;
  }
}

export async function getCommodityPrices(
  commodity: string
): Promise<AgriMarketPrice[]> {
  return getAgriMarketPrices(commodity);
}

export async function getStatePrices(
  state: string
): Promise<AgriMarketPrice[]> {
  return getAgriMarketPrices(undefined, state);
}

export async function getMarketPrices(
  market: string
): Promise<AgriMarketPrice[]> {
  return getAgriMarketPrices(undefined, undefined, market);
}

export function getAgriMarketUrl(): string {
  return AGMARKNET_BASE_URL;
}

export function getAgriMarketCommodityUrl(commodity: string): string {
  return `${AGMARKNET_BASE_URL}/SearchCmmMkt.aspx?Tx_Commodity=${encodeURIComponent(commodity)}`;
}

export function getAgriMarketStateUrl(state: string): string {
  return `${AGMARKNET_BASE_URL}/SearchCmmMkt.aspx?Tx_State=${encodeURIComponent(state)}`;
}
