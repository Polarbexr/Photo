import React from 'react';
import { View } from 'react-native';

import LottieView from 'lottie-react-native';

import { styles } from '../style/style';

export const Splash = () => {
  return (
    <View style={{...styles.container, alignItems: 'center'}}>
        <LottieView
          style={{ width: 300, height: 300 }} 
          source={require('../assets/lotties/DigitalCamera.json')}
          autoPlay
          loop
        />
    </View>
  );
};
