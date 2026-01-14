import React from 'react';
import { View, Text } from 'react-native';

export const SplashScreen = () => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' }}>
    <Text style={{ fontSize: 24, fontWeight: 'bold' }}>MonoRepo App</Text>
    <Text>Loading...</Text>
  </View>
);
