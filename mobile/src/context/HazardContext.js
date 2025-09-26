import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { hazardAPI } from '../services/api';
import Toast from 'react-native-toast-message';

const HazardContext = createContext();

const initialState = {
  hazards: [],
  loading: false,
  error: null,
  selectedHazard: null,
  filters: {
    type: 'all',
    severity: 'all',
    location: ''
  }
};

function hazardReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'SET_HAZARDS':
      return { ...state, hazards: action.payload, loading: false, error: null };
    
    case 'ADD_HAZARD':
      return { ...state, hazards: [action.payload, ...state.hazards] };
    
    case 'UPDATE_HAZARD':
      return {
        ...state,
        hazards: state.hazards.map(hazard =>
          hazard.id === action.payload.id ? action.payload : hazard
        )
      };
    
    case 'SET_SELECTED_HAZARD':
      return { ...state, selectedHazard: action.payload };
    
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    
    default:
      return state;
  }
}

export function HazardProvider({ children }) {
  const [state, dispatch] = useReducer(hazardReducer, initialState);

  const fetchHazards = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await hazardAPI.getAll();
      dispatch({ type: 'SET_HAZARDS', payload: response.data });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to fetch hazards'
      });
    }
  };

  const createHazard = async (hazardData) => {
    try {
      const response = await hazardAPI.create(hazardData);
      dispatch({ type: 'ADD_HAZARD', payload: response.data });
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Hazard reported successfully!'
      });
      return response.data;
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to report hazard'
      });
      throw error;
    }
  };

  const updateHazard = async (id, updates) => {
    try {
      const response = await hazardAPI.update(id, updates);
      dispatch({ type: 'UPDATE_HAZARD', payload: response.data });
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Hazard updated successfully!'
      });
      return response.data;
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to update hazard'
      });
      throw error;
    }
  };

  const selectHazard = (hazard) => {
    dispatch({ type: 'SET_SELECTED_HAZARD', payload: hazard });
  };

  const setFilters = (filters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const filteredHazards = state.hazards.filter(hazard => {
    if (state.filters.type !== 'all' && hazard.hazard_type !== state.filters.type) {
      return false;
    }
    if (state.filters.severity !== 'all' && hazard.severity !== state.filters.severity) {
      return false;
    }
    if (state.filters.location && !hazard.location_name.toLowerCase().includes(state.filters.location.toLowerCase())) {
      return false;
    }
    return true;
  });

  useEffect(() => {
    fetchHazards();
  }, []);

  const value = {
    ...state,
    filteredHazards,
    fetchHazards,
    createHazard,
    updateHazard,
    selectHazard,
    setFilters
  };

  return (
    <HazardContext.Provider value={value}>
      {children}
    </HazardContext.Provider>
  );
}

export function useHazards() {
  const context = useContext(HazardContext);
  if (!context) {
    throw new Error('useHazards must be used within a HazardProvider');
  }
  return context;
}

