import { makeAutoObservable } from 'mobx';

export class BaseStore {
  constructor() {
    // makeAutoObservable(this); // Removed to allow inheritance
  }
}
