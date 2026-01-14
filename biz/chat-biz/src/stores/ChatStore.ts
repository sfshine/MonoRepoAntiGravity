import { BaseStore } from '@monorepo/common-biz';
import { makeObservable, observable, action } from 'mobx';

export class ChatStore extends BaseStore {
  @observable chats: any[] = [];

  constructor() {
    super();
    makeObservable(this);
  }

  @action
  addChat(chat: any) {
    this.chats.push(chat);
  }

  @action
  loadChats() {
    // Mock load
    this.chats = [
      { id: '1', name: 'Alice', lastMessage: 'Hi there' },
      { id: '2', name: 'Bob', lastMessage: 'See you soon' }
    ];
  }
}

export const chatStore = new ChatStore();
