import { requireNativeModule, NativeModulesProxy, EventEmitter } from 'expo-modules-core';
import { spi, services, StorageServiceKey, NetworkServiceKey } from '@monorepo/common-spi';

// It loads the native module object from the JSI or falls back to
// the bridge module (from NativeModulesProxy) if the remote debugger is on.
const CommonReactNativeModule = requireNativeModule('CommonReactNative');

// Implement services using Native Module
const StorageServiceImpl = {
  getItem: async (key: string) => {
    return await CommonReactNativeModule.getItem(key);
  },
  setItem: async (key: string, value: string) => {
    return await CommonReactNativeModule.setItem(key, value);
  },
  removeItem: async (key: string) => {
    return await CommonReactNativeModule.removeItem(key);
  }
};

const NetworkServiceImpl = {
  get: async (url: string) => {
    // Demo implementation
    return { data: 'mock data from native' };
  },
  post: async (url: string, body: any) => {
    return { success: true };
  }
};

// Register services
services.register(StorageServiceKey, StorageServiceImpl);
services.register(NetworkServiceKey, NetworkServiceImpl);

export { CommonReactNativeModule };
