import { requireNativeModule, requireNativeViewManager } from 'expo-modules-core';
import React from 'react';
import { View, Text } from 'react-native';

const CommonUIReactNativeModule = requireNativeModule('CommonUIReactNative');
const CommonNativeView = requireNativeViewManager('CommonNativeView');

export const NativeCard = (props: { title: string }) => {
  return (
    <View style={{ padding: 20, backgroundColor: '#eee' }}>
      <Text>Native Card: {props.title}</Text>
      <CommonNativeView style={{ width: 100, height: 100 }} />
    </View>
  );
};
