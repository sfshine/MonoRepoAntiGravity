import React, { useEffect } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { observer } from 'mobx-react-lite';
import { chatStore } from '@monorepo/chat-biz';
import { useNavigation } from '@react-navigation/native';

export const ChatListScreen = observer(() => {
  const navigation = useNavigation<any>();

  useEffect(() => {
    chatStore.loadChats();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={chatStore.chats}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 20, borderBottomWidth: 1 }}>
            <Text onPress={() => navigation.navigate('ChatDetail', { id: item.id })}>
              {item.name}: {item.lastMessage}
            </Text>
          </View>
        )}
      />
    </View>
  );
});
