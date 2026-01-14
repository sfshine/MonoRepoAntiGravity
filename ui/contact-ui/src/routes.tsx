import React from 'react';
import { View, Text } from 'react-native';
const ContactListScreen = () => <View><Text>Contact List</Text></View>;

export const routes = [
  { name: 'ContactList', path: '/contact/list', component: ContactListScreen }
];
