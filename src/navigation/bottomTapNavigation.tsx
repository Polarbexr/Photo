/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Ionicons from "react-native-vector-icons/Ionicons";

import { HomeScreen } from '../views/home';
import { ProfileScreen } from '../views/profile';

export const BottomTapNavigation = () => {

  const Tab = createBottomTabNavigator();

  return (
   <Tab.Navigator initialRouteName="Home">
    <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="camera" color={color} size={size} />
          ),
        }}
    />
    <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-circle" color={color} size={size} />
          ),
        }}
    />
    </Tab.Navigator>
  );
};
