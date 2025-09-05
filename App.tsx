import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { RootNavigation } from './src/navigation/rootNavigation';

export const App = () => {
  return (
    <NavigationContainer>
          <RootNavigation/>
    </NavigationContainer>
  );
};
