import React, { createContext, useContext, useReducer } from 'react';
import { alertAPI } from '../services/api';
import Toast from 'react-native-toast-message';

const AlertContext = createContext();

const initialState = {
  alerts: [],
  loading: false,
  error: null,
  sendingAlert: false
};

function alertReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false, sendingAlert: false };
    
    case 'SET_ALERTS':
      return { ...state, alerts: action.payload, loading: false, error: null };
    
    case 'ADD_ALERT':
      return { ...state, alerts: [action.payload, ...state.alerts] };
    
    case 'SET_SENDING_ALERT':
      return { ...state, sendingAlert: action.payload };
    
    default:
      return state;
  }
}

export function AlertProvider({ children }) {
  const [state, dispatch] = useReducer(alertReducer, initialState);

  const sendSMSAlert = async (alertData) => {
    dispatch({ type: 'SET_SENDING_ALERT', payload: true });
    try {
      const response = await alertAPI.sendSMS(alertData);
      dispatch({ type: 'ADD_ALERT', payload: response.data });
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'SMS alerts sent successfully!'
      });
      return response.data;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to send SMS alerts'
      });
      throw error;
    } finally {
      dispatch({ type: 'SET_SENDING_ALERT', payload: false });
    }
  };

  const triggerVoiceAlert = async (alertData) => {
    dispatch({ type: 'SET_SENDING_ALERT', payload: true });
    try {
      const response = await alertAPI.triggerVoice(alertData);
      dispatch({ type: 'ADD_ALERT', payload: response.data });
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Voice alerts initiated successfully!'
      });
      return response.data;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to trigger voice alerts'
      });
      throw error;
    } finally {
      dispatch({ type: 'SET_SENDING_ALERT', payload: false });
    }
  };

  const broadcastAlert = async (alertData) => {
    dispatch({ type: 'SET_SENDING_ALERT', payload: true });
    try {
      const response = await alertAPI.broadcast(alertData);
      dispatch({ type: 'ADD_ALERT', payload: response.data });
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Alert broadcasted successfully!'
      });
      return response.data;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to broadcast alert'
      });
      throw error;
    } finally {
      dispatch({ type: 'SET_SENDING_ALERT', payload: false });
    }
  };

  const fetchAlerts = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await alertAPI.getHistory();
      dispatch({ type: 'SET_ALERTS', payload: response.data });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to fetch alerts'
      });
    }
  };

  const value = {
    ...state,
    sendSMSAlert,
    triggerVoiceAlert,
    broadcastAlert,
    fetchAlerts
  };

  return (
    <AlertContext.Provider value={value}>
      {children}
    </AlertContext.Provider>
  );
}

export function useAlerts() {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlerts must be used within an AlertProvider');
  }
  return context;
}

