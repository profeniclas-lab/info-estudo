/** INFO-ESTUDO — aulas dos módulos publicados de Informática. */
import { INF_01_LESSONS } from './informatica/inf-01-lessons.js';
import { INF_02_LESSONS } from './informatica/inf-02-lessons.js';
import { INF_03_LESSONS } from './informatica/inf-03-lessons.js';
import { INF_04_LESSONS } from './informatica/inf-04-lessons.js';
import { INF_05_LESSONS } from './informatica/inf-05-lessons.js';
import { INF_06_LESSONS } from './informatica/inf-06-lessons.js';
import { INF_07_LESSONS } from './informatica/inf-07-lessons.js';
import { INF_08_LESSONS } from './informatica/inf-08-lessons.js';
import { INF_09_LESSONS } from './informatica/inf-09-lessons.js';

import { INF_10_LESSONS } from './informatica/inf-10-lessons.js';
import { INF_11_LESSONS } from './informatica/inf-11-lessons.js';
import { INF_12_LESSONS } from './informatica/inf-12-lessons.js';
import { INF_13_LESSONS } from './informatica/inf-13-lessons.js';

import { INF_14_LESSONS } from './informatica/inf-14-lessons.js';
import { INF_15_LESSONS } from './informatica/inf-15-lessons.js';
import { INF_16_LESSONS } from './informatica/inf-16-lessons.js';
import { INF_17_LESSONS } from './informatica/inf-17-lessons.js';
import { INF_18_LESSONS } from './informatica/inf-18-lessons.js';
import { INF_19_LESSONS } from './informatica/inf-19-lessons.js';
import { INF_20_LESSONS } from './informatica/inf-20-lessons.js';
import { INF_21_LESSONS } from './informatica/inf-21-lessons.js';
import { INF_22_LESSONS } from './informatica/inf-22-lessons.js';
import { INF_23_LESSONS } from './informatica/inf-23-lessons.js';
import { INF_24_LESSONS } from './informatica/inf-24-lessons.js';
import { INF_25_LESSONS } from './informatica/inf-25-lessons.js';
import { INF_26_LESSONS } from './informatica/inf-26-lessons.js';

export const LESSONS = Object.freeze({ ...INF_01_LESSONS, ...INF_02_LESSONS, ...INF_03_LESSONS, ...INF_04_LESSONS, ...INF_05_LESSONS, ...INF_06_LESSONS, ...INF_07_LESSONS, ...INF_08_LESSONS, ...INF_09_LESSONS, ...INF_10_LESSONS, ...INF_11_LESSONS, ...INF_12_LESSONS, ...INF_13_LESSONS, ...INF_14_LESSONS, ...INF_15_LESSONS, ...INF_16_LESSONS, ...INF_17_LESSONS, ...INF_18_LESSONS, ...INF_19_LESSONS, ...INF_20_LESSONS, ...INF_21_LESSONS, ...INF_22_LESSONS, ...INF_23_LESSONS, ...INF_24_LESSONS, ...INF_25_LESSONS, ...INF_26_LESSONS });
export const getLesson = id => LESSONS[id] || null;
