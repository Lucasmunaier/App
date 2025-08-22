
export interface Passenger {
  id: string;
  name: string;
  address: string;
  valuePerTrip: number;
}

export enum TripType {
  IDA = 'ida',
  VOLTA = 'volta',
  AMBOS = 'ambos',
}

export interface Trip {
  id: string;
  passengerId: string;
  date: string; // YYYY-MM-DD
  type: TripType;
  paid: boolean;
  tripValue: number; // Snapshot of passenger's valuePerTrip at time of creation
}

export interface FuelLog {
  id: string;
  date: string; // YYYY-MM-DD
  odometer: number;
  liters: number;
  cost: number;
  kmPerLiter?: number;
}

export interface AppContextType {
  passengers: Passenger[];
  trips: Trip[];
  fuelLogs: FuelLog[];
  addPassenger: (passenger: Omit<Passenger, 'id'>) => void;
  updatePassenger: (passenger: Passenger) => void;
  deletePassenger: (passengerId: string) => void;
  addTrip: (trip: Omit<Trip, 'id' | 'paid' | 'tripValue'>) => void;
  updateTrip: (trip: Trip) => void;
  deleteTrip: (tripId: string) => void;
  markTripsAsPaid: (tripIds: string[]) => void;
  addFuelLog: (fuelLog: Omit<FuelLog, 'id' | 'kmPerLiter'>) => void;
  updateFuelLog: (fuelLog: FuelLog) => void;
  deleteFuelLog: (fuelLogId: string) => void;
}

export enum Tab {
  PASSENGERS = 'PASSENGERS',
  TRIPS = 'TRIPS',
  FUEL_LOGS = 'FUEL_LOGS',
  BILLING = 'BILLING',
  REPORTS = 'REPORTS',
}
    