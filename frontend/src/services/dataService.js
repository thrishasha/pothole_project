// Dynamic Data Service with Error Handling
import api from './api';
import { mockTamilNaduData } from './mockDataTamilNadu';

class DataService {
    constructor() {
        this.useRealApi = false;
        this.error = null;
        this.lastResponse = null;
    }

    setApiMode(useRealApi) {
        this.useRealApi = useRealApi;
        this.error = null;
        console.log(`🔄 API Mode: ${useRealApi ? 'LIVE' : 'DEMO'}`);
    }

    getError() {
        return this.error;
    }

    clearError() {
        this.error = null;
    }

    async fetchWithErrorHandling(apiCall, fallbackData, endpointName) {
        if (!this.useRealApi) {
            console.log(`📊 DEMO MODE: Using mock data for ${endpointName}`);
            return { success: true, data: fallbackData, source: 'demo' };
        }

        try {
            console.log(`🌐 LIVE MODE: Fetching ${endpointName} from API...`);
            const response = await apiCall();
            this.lastResponse = response;
            this.clearError();
            console.log(`✅ SUCCESS: ${endpointName} fetched successfully`);
            return { success: true, data: response, source: 'api' };
        } catch (error) {
            console.error(`❌ ERROR: Failed to fetch ${endpointName}`);
            this.error = {
                endpoint: endpointName,
                message: error.message,
                status: error.response?.status,
                statusText: error.response?.statusText,
                timestamp: new Date().toISOString()
            };
            return {
                success: false,
                data: fallbackData,
                source: 'fallback',
                error: this.error
            };
        }
    }

    async getDashboardStats() {
        return this.fetchWithErrorHandling(
            () => api.get('/dashboard/stats'),
            {
                totalPotholes: mockTamilNaduData.totalPotholes,
                highSeverity: mockTamilNaduData.highSeverity,
                mediumSeverity: mockTamilNaduData.mediumSeverity,
                lowSeverity: mockTamilNaduData.lowSeverity,
                thisMonthDetections: mockTamilNaduData.thisMonthDetections,
                lastMonthDetections: mockTamilNaduData.lastMonthDetections,
                avgResponseTime: mockTamilNaduData.avgResponseTime,
                resolutionRate: mockTamilNaduData.resolutionRate,
                citiesCovered: mockTamilNaduData.citiesCovered
            },
            'dashboard/stats'
        );
    }

    async getDetections(limit = 50) {
        return this.fetchWithErrorHandling(
            () => api.get('/detections', { params: { limit } }),
            { data: mockTamilNaduData.recentDetections, total: mockTamilNaduData.totalPotholes },
            'detections'
        );
    }

    async getPotholes() {
        return this.fetchWithErrorHandling(
            () => api.get('/potholes'),
            mockTamilNaduData.allPotholes,
            'potholes'
        );
    }

    async getMapData() {
        return this.fetchWithErrorHandling(
            () => api.get('/map-data'),
            { locations: mockTamilNaduData.mapLocations },
            'map-data'
        );
    }

    async getZoneWiseData() {
        return this.fetchWithErrorHandling(
            () => api.get('/analytics/zone-wise'),
            mockTamilNaduData.cityWiseData,
            'analytics/zone-wise'
        );
    }

    async getSeverityData() {
        return this.fetchWithErrorHandling(
            () => api.get('/analytics/severity'),
            mockTamilNaduData.severityData,
            'analytics/severity'
        );
    }
}

export default new DataService();