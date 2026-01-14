import { IStorageService, INetworkService } from './types';

export * from './types';

class ServiceRegistry {
  private static instance: ServiceRegistry;
  private services: Map<string, any> = new Map();

  private constructor() {}

  static getInstance(): ServiceRegistry {
    if (!ServiceRegistry.instance) {
      ServiceRegistry.instance = new ServiceRegistry();
    }
    return ServiceRegistry.instance;
  }

  register<T>(name: string, service: T) {
    this.services.set(name, service);
  }

  get<T>(name: string): T {
    const service = this.services.get(name);
    if (!service) {
      throw new Error(`Service ${name} not registered`);
    }
    return service;
  }
}

export const services = ServiceRegistry.getInstance();

export const StorageServiceKey = 'StorageService';
export const NetworkServiceKey = 'NetworkService';

export const spi = {
  get storage(): IStorageService {
    return services.get<IStorageService>(StorageServiceKey);
  },
  get network(): INetworkService {
    return services.get<INetworkService>(NetworkServiceKey);
  }
};
