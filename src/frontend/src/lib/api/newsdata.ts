// NewsData.io API Integration for Agricultural News
const NEWSDATA_API_URL = "https://newsdata.io/api/1/news";

export interface NewsArticle {
  article_id: string;
  title: string;
  link: string;
  keywords?: string[];
  creator?: string[];
  description: string;
  content: string;
  pubDate: string;
  image_url?: string;
  source_id: string;
  source_priority: number;
  country: string[];
  category: string[];
  language: string;
}

export interface NewsDataResponse {
  status: string;
  totalResults: number;
  results: NewsArticle[];
  nextPage?: string;
}

export function getNewsDataApiKey(): string | null {
  return import.meta.env.VITE_NEWSDATA_API_KEY || null;
}

export async function getAgriculturalNews(
  query: string = "agriculture farming crops",
  language: string = "en",
  country: string = "in"
): Promise<NewsDataResponse> {
  const apiKey = getNewsDataApiKey();
  
  if (!apiKey) {
    throw new Error("NewsData.io API key not configured");
  }

  const url = new URL(NEWSDATA_API_URL);
  url.searchParams.append("apikey", apiKey);
  url.searchParams.append("q", query);
  url.searchParams.append("language", language);
  url.searchParams.append("country", country);

  try {
    const response = await fetch(url.toString());
    
    if (!response.ok) {
      throw new Error(`NewsData.io API error: ${response.status}`);
    }

    const data: NewsDataResponse = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching agricultural news:", error);
    throw error;
  }
}

export async function getIndianFarmingNews(): Promise<NewsArticle[]> {
  try {
    const response = await getAgriculturalNews(
      "agriculture farming crops government schemes PM Kisan",
      "en",
      "in"
    );
    return response.results;
  } catch (error) {
    console.error("Error fetching Indian farming news:", error);
    return [];
  }
}

export async function getWeatherNews(): Promise<NewsArticle[]> {
  try {
    const response = await getAgriculturalNews(
      "weather monsoon rainfall temperature farming",
      "en",
      "in"
    );
    return response.results;
  } catch (error) {
    console.error("Error fetching weather news:", error);
    return [];
  }
}

export async function getMarketPriceNews(): Promise<NewsArticle[]> {
  try {
    const response = await getAgriculturalNews(
      "mandi prices market rates MSP crops",
      "en",
      "in"
    );
    return response.results;
  } catch (error) {
    console.error("Error fetching market price news:", error);
    return [];
  }
}
