// Comprehensive Agricultural API Integration Service
// This file combines all agricultural data sources into a unified interface

import {
  getAgriculturalNews,
  getIndianFarmingNews,
  getWeatherNews,
  getMarketPriceNews,
  type NewsArticle,
} from './newsdata';

import {
  getMarketPrices,
  getWeatherData,
  getCropPrices,
  type MarketPrice,
  type WeatherData,
} from './apimarket';

import {
  getAgriMarketPrices,
  getCommodityPrices,
  getStatePrices,
  getMarketPrices as getAgriMarketMarketPrices,
  getAgriMarketUrl,
  getAgriMarketCommodityUrl,
  getAgriMarketStateUrl,
  type AgriMarketPrice,
} from './agrimarket';

export interface AgriculturalData {
  news: NewsArticle[];
  marketPrices: MarketPrice[];
  agriMarketPrices: AgriMarketPrice[];
  weatherData?: WeatherData;
}

export interface AgriculturalPortal {
  name: string;
  url: string;
  description: string;
  category: 'news' | 'market' | 'weather' | 'satellite' | 'government';
}

export const AGRICULTURAL_PORTALS: AgriculturalPortal[] = [
  {
    name: 'AGMARKNET',
    url: import.meta.env.VITE_AGRIMARKET_URL || 'https://agmarknet.gov.in/home',
    description: 'Official Indian government agricultural market price portal',
    category: 'government'
  },
  {
    name: 'World Monitor',
    url: import.meta.env.VITE_WORLDMONITOR_URL || 'https://github.com/koala73/worldmonitor',
    description: 'Global agricultural monitoring and satellite data',
    category: 'satellite'
  },
  {
    name: 'Zoom Earth',
    url: import.meta.env.VITE_ZOOM_EARTH_URL || 'https://zoom.earth',
    description: 'Real-time satellite imagery and weather data',
    category: 'satellite'
  },
  {
    name: 'NASA Earthdata',
    url: import.meta.env.VITE_NASA_EARTHDATA_URL || 'https://www.earthdata.nasa.gov',
    description: 'NASA satellite data for agriculture and crop monitoring',
    category: 'satellite'
  },
  {
    name: 'YouTube Satellite India',
    url: import.meta.env.VITE_YOUTUBE_SATELLITE_INDIA_URL || 'https://www.youtube.com',
    description: 'Satellite imagery and agricultural monitoring videos for India',
    category: 'satellite'
  },
  {
    name: 'Shutterstock Satellite India',
    url: import.meta.env.VITE_SHUTTERSTOCK_SATELLITE_INDIA_URL || 'https://www.shutterstock.com',
    description: 'High-resolution satellite imagery of Indian agricultural regions',
    category: 'satellite'
  }
];

// Unified agricultural data fetching
export async function getAllAgriculturalData(
  commodity?: string,
  state?: string
): Promise<AgriculturalData> {
  try {
    const [news, marketPrices, agriMarketPrices] = await Promise.all([
      getIndianFarmingNews(),
      commodity ? getCropPrices(commodity) : getMarketPrices(),
      commodity ? getCommodityPrices(commodity) : getAgriMarketPrices()
    ]);

    return {
      news,
      marketPrices,
      agriMarketPrices
    };
  } catch (error) {
    console.error('Error fetching agricultural data:', error);
    return {
      news: [],
      marketPrices: [],
      agriMarketPrices: []
    };
  }
}

// Get news by category
export async function getNewsByCategory(category: 'farming' | 'weather' | 'market'): Promise<NewsArticle[]> {
  switch (category) {
    case 'farming':
      return getIndianFarmingNews();
    case 'weather':
      return getWeatherNews();
    case 'market':
      return getMarketPriceNews();
    default:
      return getIndianFarmingNews();
  }
}

// Get market prices from all sources
export async function getAllMarketPrices(
  commodity?: string,
  state?: string
): Promise<{ apiMarket: MarketPrice[]; agriMarket: AgriMarketPrice[] }> {
  try {
    const [apiMarket, agriMarket] = await Promise.all([
      commodity ? getCropPrices(commodity) : getMarketPrices(),
      commodity ? getCommodityPrices(commodity) : getAgriMarketPrices(state)
    ]);

    return { apiMarket, agriMarket };
  } catch (error) {
    console.error('Error fetching market prices:', error);
    return { apiMarket: [], agriMarket: [] };
  }
}

// Get portal URLs
export function getPortalUrl(portalName: string): string | undefined {
  const portal = AGRICULTURAL_PORTALS.find(p => 
    p.name.toLowerCase().includes(portalName.toLowerCase())
  );
  return portal?.url;
}

// Get portals by category
export function getPortalsByCategory(category: AgriculturalPortal['category']): AgriculturalPortal[] {
  return AGRICULTURAL_PORTALS.filter(p => p.category === category);
}

// Get all portal URLs
export function getAllPortalUrls(): string[] {
  return AGRICULTURAL_PORTALS.map(p => p.url);
}

// Export individual services for direct access
export {
  getAgriculturalNews,
  getIndianFarmingNews,
  getWeatherNews,
  getMarketPriceNews,
  getMarketPrices as getApiMarketPrices,
  getWeatherData,
  getCropPrices,
  getAgriMarketPrices,
  getCommodityPrices,
  getStatePrices,
  getAgriMarketMarketPrices,
  getAgriMarketUrl,
  getAgriMarketCommodityUrl,
  getAgriMarketStateUrl
};
