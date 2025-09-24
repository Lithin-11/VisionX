import { useState, useEffect } from 'react';
import { Accelerometer, Gyroscope, ThreeAxisMeasurement, Subscription } from 'expo-sensors';
import * as Location from 'expo-location';
import FallAlert from '../utils/FallAlert'; 

const ACCELERATION_THRESHOLD = 5;
const FALL_INACTIVITY_TIME = 200;

export const useFallDetection = () => {
  const [fallDetected, setFallDetected] = useState<boolean>(false);
  const [fallAlertVisible, setFallAlertVisible] = useState<boolean>(false); // Manage alert visibility

  useEffect(() => {
    let accelSubscription: Subscription | null = null;
    let gyroSubscription: Subscription | null = null;
    
    Accelerometer.setUpdateInterval(100);
    accelSubscription = Accelerometer.addListener((data: ThreeAxisMeasurement) => {
      const { x, y, z } = data;
      const totalAcceleration = Math.sqrt(x * x + y * y + z * z);

      if (totalAcceleration > ACCELERATION_THRESHOLD) {
        setFallDetected(true);
        setFallAlertVisible(true); // Show custom alert immediately
        setTimeout(() => {
          setFallDetected(false);
        }, FALL_INACTIVITY_TIME);
      }
    });

    Gyroscope.setUpdateInterval(100);
    gyroSubscription = Gyroscope.addListener((data: ThreeAxisMeasurement) => {
      // Gyroscope handling if necessary
    });

    return () => {
      accelSubscription && accelSubscription.remove();
      gyroSubscription && gyroSubscription.remove();
    };
  }, []);

  useEffect(() => {
    const handleFallDetected = async () => {
      if (fallDetected) {
        try {
          const { coords } = await Location.getCurrentPositionAsync({});
          const { latitude, longitude } = coords;
          const googleMapsLink = `https://maps.google.com/maps/?q=${latitude},${longitude}`;
          const response = await fetch('https://visionxserver.vercel.app/api', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              text: `Fall is detected. Please check the user. Detected Location - Latitude: ${latitude}, Longitude: ${longitude}. Map Link: ${googleMapsLink}`,
            }),
          });

          const responseJson = await response.json();
          if (response.ok) {
            console.log(`Success: ${responseJson.message}`);
          } else {
            console.error(`Failed: ${responseJson.message}`);
          }

          console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
          console.log(`Google Maps Link: ${googleMapsLink}`);
        } catch (error) {
          console.error('Error:', error);
        }
      }
    };

    handleFallDetected();
  }, [fallDetected]);

  return {
    fallAlertVisible, // Return alert visibility state
    setFallAlertVisible, // Return function to close alert
  };
};
