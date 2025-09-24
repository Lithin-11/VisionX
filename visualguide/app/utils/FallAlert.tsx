import React from 'react';
import { Modal, View, Text, TouchableOpacity, Image } from 'react-native';
import tw from 'twrnc';

interface FallAlertProps {
  visible: boolean;
  onClose: () => void;
}

const FallAlert: React.FC<FallAlertProps> = ({ visible, onClose }) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={tw`flex-1 justify-center items-center bg-black bg-opacity-70`}>
        <View style={tw`w-80 bg-white p-6 rounded-lg shadow-lg`}>
          {/* Falling Person Image */}
          <Image
            source={require('../../assets/images/fall.png')} // Update with the correct image path
            style={tw`w-full h-32 mb-4 rounded-lg`} // Adjust height as needed
            resizeMode="contain"
          />
          <Text style={tw`text-lg font-bold text-center mb-2 text-red-500`}>
            Fall Detected!
          </Text>
          <Text style={tw`text-center mb-4`}>
            A strong movement was detected, possibly indicating a fall.
          </Text>
          <TouchableOpacity
            style={tw`w-full bg-blue-500 p-3 rounded-lg items-center`}
            onPress={onClose}
            accessibilityLabel="Close fall alert"
            accessibilityRole="button"
          >
            <Text style={tw`text-white font-bold`}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default FallAlert;
