import React from 'react';

export interface AppRegistration {
  executable: string; // e.g., "Terminal.exe"
  name: string; // e.g., "MS-DOS Prompt"
  icon: string; // e.g., "terminal_icon"
  description: string;
  component: React.FC<any>; // The React component to render when launched
  windowDefaults: {
    width: number;
    height: number;
    title?: string;
  };
}

class ApplicationRegistry {
  private apps: Map<string, AppRegistration> = new Map();

  public register(app: AppRegistration): void {
    const key = app.executable.toLowerCase();
    if (this.apps.has(key)) {
      console.warn(`Application ${app.executable} is already registered.`);
    }
    this.apps.set(key, app);
  }

  public get(executable: string): AppRegistration | undefined {
    return this.apps.get(executable.toLowerCase());
  }

  public getAll(): AppRegistration[] {
    return Array.from(this.apps.values());
  }
}

export const osAppRegistry = new ApplicationRegistry();
