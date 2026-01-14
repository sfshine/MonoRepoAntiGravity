import React from 'react';
import { View, Text, Button } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';

export const ChatDetailScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { id } = route.params || {};

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Chat Detail for ID: {id}</Text>
      <Button 
        title="View User Profile" 
        onPress={() => navigation.navigate('UserProfile', { id: 'user_123' })} 
      />
    </View>
  );
};
