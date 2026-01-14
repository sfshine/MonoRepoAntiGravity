import { BaseStore } from '@monorepo/common-biz';
import { makeAutoObservable } from 'mobx';

export class UserStore extends BaseStore {
  constructor() {
    super();
    makeAutoObservable(this);
  }
  currentUser = { name: 'Guest' };
  
  login(name: string) {
    this.currentUser = { name };
  }
}

export const userStore = new UserStore();
