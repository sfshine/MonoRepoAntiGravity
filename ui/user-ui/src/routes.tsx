import React from 'react';
import { View, Text } from 'react-native';

const LoginScreen = () => <View><Text>Login</Text></View>;
const UserProfileScreen = ({route}: any) => <View><Text>Profile {route.params?.id}</Text></View>;

export const routes = [
  { name: 'Login', path: '/user/login', component: LoginScreen },
  { name: 'UserProfile', path: '/user/profile/:id', component: UserProfileScreen }
];
