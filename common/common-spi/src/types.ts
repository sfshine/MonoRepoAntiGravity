export interface IStorageService {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

export interface INetworkService {
  get(url: string): Promise<any>;
  post(url: string, body: any): Promise<any>;
}
