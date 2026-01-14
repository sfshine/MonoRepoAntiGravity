import { ChatListScreen } from './screens/ChatListScreen';
import { ChatDetailScreen } from './screens/ChatDetailScreen';

export const routes = [
  { name: 'ChatList', path: '/chat/list', component: ChatListScreen },
  { name: 'ChatDetail', path: '/chat/detail/:id', component: ChatDetailScreen }
];
