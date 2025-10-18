export interface Service {
  _id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  category: string;
  image?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ServiceCategory {
  name: string;
  services: Service[];
}

/**
 * Fetch all services from the API
 * @returns Promise<Service[]>
 */
export async function fetchServices(): Promise<Service[]> {
  try {
    console.log('Fetching services from API...');
    const response = await fetch('/api/services');
    console.log('API response status:', response.status);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log('API response data:', data);
    // Handle both response formats: {services: [...]} or direct array
    const services = data.services || (Array.isArray(data) ? data : []);
    console.log('Processed services count:', services.length);
    console.log('First service sample:', services[0]);
    return services;
  } catch (error) {
    console.error('Error fetching services:', error);
    return [];
  }
}

/**
 * Fetch services by category
 * @param category - The category to filter by
 * @returns Promise<Service[]>
 */
export async function fetchServicesByCategory(category: string): Promise<Service[]> {
  try {
    const services = await fetchServices();
    return services.filter(service => 
      service.category.toLowerCase() === category.toLowerCase()
    );
  } catch (error) {
    console.error('Error fetching services by category:', error);
    return [];
  }
}

/**
 * Group services by category
 * @param services - Array of services to group
 * @returns ServiceCategory[]
 */
export function groupServicesByCategory(services: Service[]): ServiceCategory[] {
  const grouped: { [key: string]: Service[] } = {};
  
  services.forEach(service => {
    if (!grouped[service.category]) {
      grouped[service.category] = [];
    }
    grouped[service.category].push(service);
  });
  
  return Object.entries(grouped).map(([name, services]) => ({
    name,
    services
  }));
}

/**
 * Filter services by keywords (case-insensitive)
 * @param services - Array of services to filter
 * @param keywords - Array of keywords to search for
 * @returns Service[]
 */
export function filterServicesByKeywords(services: Service[], keywords: string[]): Service[] {
  return services.filter(service => 
    keywords.some(keyword => 
      service.name.toLowerCase().includes(keyword.toLowerCase()) ||
      service.description.toLowerCase().includes(keyword.toLowerCase())
    )
  );
}

/**
 * Get featured services (first 3 services)
 * @param services - Array of services
 * @returns Service[]
 */
export function getFeaturedServices(services: Service[]): Service[] {
  return services.slice(0, 3);
}

/**
 * Format price with currency
 * @param price - The price to format
 * @param currency - Currency code (default: 'KES')
 * @returns string
 */
export function formatPrice(price: number, currency: string = 'KES'): string {
  return `${currency} ${price.toLocaleString()}`;
}

/**
 * Format duration in minutes
 * @param duration - Duration in minutes
 * @returns string
 */
export function formatDuration(duration: number): string {
  return `${duration} min`;
}

/**
 * Create a service card object for display
 * @param service - The service to create card for
 * @returns Object with formatted display properties
 */
export function createServiceCard(service: Service) {
  return {
    id: service._id,
    title: service.name,
    description: service.description,
    price: formatPrice(service.price),
    duration: formatDuration(service.duration),
    category: service.category,
    isActive: service.isActive !== false
  };
}