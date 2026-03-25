import React, { createContext, useState, useContext, useCallback } from 'react';
import { rideAPI } from '../services/api';

const RideContext = createContext(null);

export const useRide = () => {
  const context = useContext(RideContext);
  if (!context) {
    throw new Error('useRide must be used within RideProvider');
  }
  return context;
};

export const RideProvider = ({ children }) => {
  const [rides, setRides] = useState([]);
  const [currentRide, setCurrentRide] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    from: '',
    to: '',
    date: '',
    genderPreference: 'any',
    maxPrice: '',
  });

  const fetchRides = useCallback(async (searchParams = {}) => {
    setLoading(true);
    try {
      const response = await rideAPI.searchRides({ ...filters, ...searchParams });
      setRides(response.data.rides || []);
      return { success: true, rides: response.data.rides };
    } catch (error) {
      console.error('Fetch rides failed:', error);
      return { success: false, error: error.response?.data?.message || 'Failed to fetch rides' };
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const createRide = async (rideData) => {
    try {
      const response = await rideAPI.createRide(rideData);
      return { success: true, ride: response.data.ride };
    } catch (error) {
      console.error('Create ride failed:', error);
      return { success: false, error: error.response?.data?.message || 'Failed to create ride' };
    }
  };

  const getRideDetails = async (rideId) => {
    setLoading(true);
    try {
      const response = await rideAPI.getRideById(rideId);
      setCurrentRide(response.data.ride);
      return { success: true, ride: response.data.ride };
    } catch (error) {
      console.error('Get ride details failed:', error);
      return { success: false, error: error.response?.data?.message || 'Failed to get ride details' };
    } finally {
      setLoading(false);
    }
  };

  const joinRide = async (rideId) => {
    try {
      const response = await rideAPI.joinRide(rideId);
      return { success: true, message: response.data.message };
    } catch (error) {
      console.error('Join ride failed:', error);
      return { success: false, error: error.response?.data?.message || 'Failed to join ride' };
    }
  };

  const leaveRide = async (rideId) => {
    try {
      const response = await rideAPI.leaveRide(rideId);
      return { success: true, message: response.data.message };
    } catch (error) {
      console.error('Leave ride failed:', error);
      return { success: false, error: error.response?.data?.message || 'Failed to leave ride' };
    }
  };

  const getUserRides = async () => {
    setLoading(true);
    try {
      const response = await rideAPI.getUserRides();
      return { success: true, rides: response.data.rides };
    } catch (error) {
      console.error('Get user rides failed:', error);
      return { success: false, error: error.response?.data?.message || 'Failed to get rides' };
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const value = {
    rides,
    currentRide,
    loading,
    filters,
    fetchRides,
    createRide,
    getRideDetails,
    joinRide,
    leaveRide,
    getUserRides,
    updateFilters,
  };

  return <RideContext.Provider value={value}>{children}</RideContext.Provider>;
};
