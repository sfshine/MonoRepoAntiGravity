import React from 'react';

export interface RouteConfig {
  name: string;
  path: string;
  component: React.ComponentType<any>;
}

class RouterManager {
  private static instance: RouterManager;
  private routes: Map<string, RouteConfig[]> = new Map();

  private constructor() {}

  static getInstance(): RouterManager {
    if (!RouterManager.instance) {
      RouterManager.instance = new RouterManager();
    }
    return RouterManager.instance;
  }

  registerRoutes(moduleName: string, routes: RouteConfig[]) {
    this.routes.set(moduleName, routes);
  }

  getAllRoutes(): RouteConfig[] {
    let allRoutes: RouteConfig[] = [];
    this.routes.forEach((routes) => {
      allRoutes = [...allRoutes, ...routes];
    });
    return allRoutes;
  }
}

export const routerManager = RouterManager.getInstance();
