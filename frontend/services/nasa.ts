import { NearEarthObject } from '../types';
import { calculateRiskScore } from './risk';

// In a Docker environment, we point to the backend service. 
// For client-side requests, we use the mapped port on localhost or the domain.
const BACKEND_URL = 'http://localhost:4000/api';

export const fetchNEOs = async (startDate?: string): Promise<NearEarthObject[]> => {
  const today = new Date().toISOString().split('T')[0];
  const start = startDate || today;
  
  try {
    const response = await fetch(`${BACKEND_URL}/neos?start_date=${start}`);
    
    if (!response.ok) {
      throw new Error(`Cosmic Link Failure: ${response.status}`);
    }
    
    const data = await response.json();
    const neoList: NearEarthObject[] = [];
    
    if (data.near_earth_objects) {
      Object.values(data.near_earth_objects).forEach((dayNEOs: any) => {
        dayNEOs.forEach((neo: any) => {
          const normalized: NearEarthObject = {
            ...neo,
            risk_score: calculateRiskScore(neo)
          };
          neoList.push(normalized);
        });
      });
    }
    
    return neoList;
  } catch (error: any) {
    console.error("Telemetry Error:", error.message);
    throw error;
  }
};