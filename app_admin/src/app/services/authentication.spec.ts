import { Authentication } from './authentication';
import { TripDataService } from '../services/trip-data.service';

describe('Authentication', () => {
  it('should create an instance', () => {
    // Create minimal mock objects
    const mockStorage = {} as Storage;
    const mockTripDataService = {} as TripDataService;
    
    expect(new Authentication(mockStorage, mockTripDataService)).toBeTruthy();
  });
});

