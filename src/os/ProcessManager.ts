import { osEventBus } from './EventBus';
import { osAppRegistry } from './ApplicationRegistry';
import { osWindowManager } from './WindowManager';

export type ProcessState = 'RUNNING' | 'TERMINATED' | 'SUSPENDED';

export interface Process {
  pid: number;
  executable: string;
  name: string;
  state: ProcessState;
  memoryUsage: number; // Simulated
  cpuUsage: number;    // Simulated
  startTime: number;
  windowId?: string; // ID of the window associated with this process
}

class ProcessManager {
  private processes: Map<number, Process> = new Map();
  private nextPid = 1000;

  constructor() {
    // Start some background system processes
    this.spawnSystemProcess('kernel32.dll', 'Windows Kernel');
    this.spawnSystemProcess('explorer.exe', 'Windows Explorer');
  }

  private spawnSystemProcess(executable: string, name: string) {
    const pid = this.nextPid++;
    this.processes.set(pid, {
      pid,
      executable,
      name,
      state: 'RUNNING',
      memoryUsage: Math.floor(Math.random() * 1024 * 10), // Random 0-10MB
      cpuUsage: 0,
      startTime: Date.now()
    });
  }

  private generatePID(): number {
    return this.nextPid++;
  }

  public launch(executable: string, args?: string[]): string {
    const app = osAppRegistry.get(executable);
    if (!app) {
      console.error(`[ProcessManager] Could not find executable: ${executable}`);
      return '';
    }

    const pid = this.generatePID();
    const process: Process = {
      pid,
      executable,
      name: app.name,
      state: 'RUNNING',
      memoryUsage: Math.floor(Math.random() * 1024 * 50), // Random 0-50MB
      cpuUsage: Math.floor(Math.random() * 5),
      startTime: Date.now()
    };

    this.processes.set(pid, process);
    console.log(`[ProcessManager] Launched ${executable} with PID ${pid}`);
    osEventBus.emit('PROCESS_STARTED', { pid, executable, args });

    // For now, immediately open a window (1:1 mapping)
    // Eventually, processes might manage multiple windows or run in background
    osWindowManager.open(pid, executable, app.windowDefaults?.title || app.name, app.icon, app.windowDefaults, { args });

    return pid.toString();
  }

  public kill(pid: number): boolean {
    const process = this.processes.get(pid);
    if (!process) return false;

    process.state = 'TERMINATED';
    this.processes.delete(pid);
    osEventBus.emit('PROCESS_TERMINATED', process);
    
    console.log(`[ProcessManager] Terminated PID: ${pid}`);
    return true;
  }

  public getProcess(pid: number): Process | undefined {
    return this.processes.get(pid);
  }

  public getAllProcesses(): Process[] {
    return Array.from(this.processes.values());
  }
}

export const osProcessManager = new ProcessManager();
