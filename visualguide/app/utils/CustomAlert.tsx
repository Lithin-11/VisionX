import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import tw from 'twrnc';

interface CustomAlertProps {
  visible: boolean;
  title: string;
  message: string;
  onOk: () => void;  // Handler for OK click
  onClose: () => void; // Handler for closing the alert
}

const CustomAlert: React.FC<CustomAlertProps> = ({ visible, title, message, onOk, onClose }) => {
  const [timer, setTimer] = useState(5); // Set timer for 5 seconds

  useEffect(() => {
    let countdown: NodeJS.Timeout;

    if (visible) {
      setTimer(5); // Reset timer when alert becomes visible
      countdown = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(countdown); // Clear interval when it reaches 0
            onClose(); // Automatically close the alert
            return 0; // Ensure timer doesn't go negative
          }
          return prev - 1; // Decrease timer
        });
      }, 1000); // Update every second

      return () => clearInterval(countdown); // Clean up interval on unmount
    }
  }, [visible, onClose]);

  return (
    <Modal  transparent={true} animationType="slide" visible={visible}>
      <View style={tw`flex-1 justify-center items-center bg-black bg-opacity-70`}>
        <View style={tw`bg-white rounded-lg p-6 w-4/5 shadow-lg`}>
          <Text style={tw`text-2xl font-bold text-blue-600 text-center mb-2`}>VisionX</Text>
          <Text style={tw`text-lg font-semibold text-gray-800 text-center mb-4`}>{title}</Text>
          <Text style={tw`text-gray-700 text-center mb-6`}>{message}</Text>
          <Text style={tw`text-lg font-semibold text-center mb-4`}>
            Closing in {timer} seconds...
          </Text>
          <TouchableOpacity onPress={() => { onOk(); onClose(); }} style={tw`bg-blue-600 p-3 rounded-md`}>
            <Text style={tw`text-white text-center font-bold`}>Open</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default CustomAlert;
