
import React, { createContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { Passenger, Trip, FuelLog, AppContextType, TripType } from '../types';

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEYS = {
  PASSENGERS: 'transportAppPassengers',
  TRIPS: 'transportAppTrips',
  FUEL_LOGS: 'transportAppFuelLogs',
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [passengers, setPassengers] = useState<Passenger[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.PASSENGERS);
    return saved ? JSON.parse(saved) : [];
  });
  const [trips, setTrips] = useState<Trip[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.TRIPS);
    return saved ? JSON.parse(saved) : [];
  });
  const [fuelLogs, setFuelLogs] = useState<FuelLog[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.FUEL_LOGS);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.PASSENGERS, JSON.stringify(passengers));
  }, [passengers]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.TRIPS, JSON.stringify(trips));
  }, [trips]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.FUEL_LOGS, JSON.stringify(fuelLogs));
  }, [fuelLogs]);

  const addPassenger = useCallback((passengerData: Omit<Passenger, 'id'>) => {
    setPassengers(prev => [...prev, { ...passengerData, id: crypto.randomUUID() }]);
  }, []);

  const updatePassenger = useCallback((updatedPassenger: Passenger) => {
    setPassengers(prev => prev.map(p => p.id === updatedPassenger.id ? updatedPassenger : p));
  }, []);

  const deletePassenger = useCallback((passengerId: string) => {
    setPassengers(prev => prev.filter(p => p.id !== passengerId));
    setTrips(prev => prev.filter(t => t.passengerId !== passengerId)); // Also delete trips associated with passenger
  }, []);

  const addTrip = useCallback((tripData: Omit<Trip, 'id' | 'paid' | 'tripValue'>) => {
    const passenger = passengers.find(p => p.id === tripData.passengerId);
    if (!passenger) {
      console.error("Passenger not found for trip");
      return;
    }
    const calculatedTripValue = tripData.type === TripType.AMBOS 
      ? passenger.valuePerTrip * 2 
      : passenger.valuePerTrip;

    const newTrip: Trip = {
      ...tripData,
      id: crypto.randomUUID(),
      paid: false,
      tripValue: calculatedTripValue,
    };
    setTrips(prev => [...prev, newTrip]);
  }, [passengers]);

  const updateTrip = useCallback((updatedTripData: Trip) => {
    const passenger = passengers.find(p => p.id === updatedTripData.passengerId);
    if (!passenger) {
      console.error("Passenger not found for trip update. Cannot recalculate trip value.");
      // Fallback: update with the trip value as it came, or handle error
      setTrips(prev => prev.map(t => t.id === updatedTripData.id ? updatedTripData : t));
      return;
    }

    const calculatedTripValue = updatedTripData.type === TripType.AMBOS 
      ? passenger.valuePerTrip * 2 
      : passenger.valuePerTrip;
    
    const finalTripToUpdate: Trip = {
        ...updatedTripData,
        tripValue: calculatedTripValue,
    };

    setTrips(prev => prev.map(t => t.id === finalTripToUpdate.id ? finalTripToUpdate : t));
  }, [passengers]);

  const deleteTrip = useCallback((tripId: string) => {
    setTrips(prev => prev.filter(t => t.id !== tripId));
  }, []);

  const markTripsAsPaid = useCallback((tripIds: string[]) => {
    setTrips(prev => prev.map(t => tripIds.includes(t.id) ? { ...t, paid: true } : t));
  }, []);

  const addFuelLog = useCallback((fuelLogData: Omit<FuelLog, 'id' | 'kmPerLiter'>) => {
    let kmPerLiter: number | undefined = undefined;
    if (fuelLogs.length > 0) {
      const potentialPrevLogs = fuelLogs.filter(fl => fl.odometer < fuelLogData.odometer);
      if(potentialPrevLogs.length > 0) {
        const actualPrevLog = potentialPrevLogs.sort((a,b) => b.odometer - a.odometer)[0];
         if (actualPrevLog && fuelLogData.odometer > actualPrevLog.odometer && fuelLogData.liters > 0) {
            kmPerLiter = (fuelLogData.odometer - actualPrevLog.odometer) / fuelLogData.liters;
        }
      }
    }
    const newFuelLog: FuelLog = {
      ...fuelLogData,
      id: crypto.randomUUID(),
      kmPerLiter: kmPerLiter ? parseFloat(kmPerLiter.toFixed(2)) : undefined,
    };
    setFuelLogs(prev => [...prev, newFuelLog].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
  }, [fuelLogs]);


  const updateFuelLog = useCallback((updatedFuelLog: FuelLog) => {
    setFuelLogs(prev => {
        const newLogs = prev.map(fl => fl.id === updatedFuelLog.id ? updatedFuelLog : fl);
        const sortedLogs = [...newLogs].filter(fl => fl.id !== updatedFuelLog.id).sort((a, b) => a.odometer - b.odometer);
        const prevLog = sortedLogs.filter(log => log.odometer < updatedFuelLog.odometer).pop();

        let newKmPerLiter: number | undefined = undefined;
        if (prevLog && updatedFuelLog.odometer > prevLog.odometer && updatedFuelLog.liters > 0) {
            newKmPerLiter = (updatedFuelLog.odometer - prevLog.odometer) / updatedFuelLog.liters;
        }
        
        const finalUpdatedLog = {...updatedFuelLog, kmPerLiter: newKmPerLiter ? parseFloat(newKmPerLiter.toFixed(2)) : undefined };

        return newLogs.map(fl => fl.id === finalUpdatedLog.id ? finalUpdatedLog : fl)
                      .sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    });
  }, []);

  const deleteFuelLog = useCallback((fuelLogId: string) => {
    setFuelLogs(prev => prev.filter(fl => fl.id !== fuelLogId));
  }, []);

  return (
    <AppContext.Provider value={{
      passengers, trips, fuelLogs,
      addPassenger, updatePassenger, deletePassenger,
      addTrip, updateTrip, deleteTrip, markTripsAsPaid,
      addFuelLog, updateFuelLog, deleteFuelLog
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = React.useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
