import type { TaskStateModel } from './TaskStateModel';

export type TaskModel = {
  id: string;
  name: string;
  duration: number; //em minutos
  startDate: number;
  completedDate: number | null;
  interruptedDate: number | null;
  type: keyof TaskStateModel['config'];
};
