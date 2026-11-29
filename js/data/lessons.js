/** INFO-ESTUDO — aulas dos módulos publicados de Informática. */
import { INF_01_LESSONS } from './informatica/inf-01-lessons.js';

export const LESSONS = Object.freeze({ ...INF_01_LESSONS });
export const getLesson = id => LESSONS[id] || null;
