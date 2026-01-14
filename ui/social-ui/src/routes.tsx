import React from 'react';
import { View, Text } from 'react-native';
const SocialFeedScreen = () => <View><Text>Social Feed</Text></View>;

export const routes = [
  { name: 'SocialFeed', path: '/social/feed', component: SocialFeedScreen }
];
