import { phase1Content } from './lessons/phase1.js';
import { phase1Lessons3to4 } from './lessons/phase1-lessons3-4.js';
import { phase1Lessons5to6 } from './lessons/phase1-lessons5-6.js';
import { phase1Lessons7to8 } from './lessons/phase1-lessons7-8.js';
import { phase2Content } from './lessons/phase2.js';
import { phase3Content } from './lessons/phase3.js';
import { phase4Content } from './lessons/phase4.js';
import { phase5Content } from './lessons/phase5.js';
import { phase6Content } from './lessons/phase6.js';
import { phase7Content } from './lessons/phase7.js';
import { phase8Content } from './lessons/phase8.js';
import { phase9Content } from './lessons/phase9.js';
import { phase10Content } from './lessons/phase10.js';
import { phase11Content } from './lessons/phase11.js';
import { phase12Content } from './lessons/phase12.js';
import { phase13Content } from './lessons/phase13.js';
import { phase14Content } from './lessons/phase14.js';
import { phase15Content } from './lessons/phase15.js';
import { phase16Content } from './lessons/phase16.js';
import { phase17Content } from './lessons/phase17.js';
import { phase18Content } from './lessons/phase18.js';
import { phase19Content } from './lessons/phase19.js';

export function getLessonContent(phaseId, lessonId) {
  const contentMap = {
    1: {
      ...phase1Content,
      ...phase1Lessons3to4,
      ...phase1Lessons5to6,
      ...phase1Lessons7to8
    },
    2: phase2Content,
    3: phase3Content,
    4: phase4Content,
    5: phase5Content,
    6: phase6Content,
    7: phase7Content,
    8: phase8Content,
    9: phase9Content,
    10: phase10Content,
    11: phase11Content,
    12: phase12Content,
    13: phase13Content,
    14: phase14Content,
    15: phase15Content,
    16: phase16Content,
    17: phase17Content,
    18: phase18Content,
    19: phase19Content
  };

  return contentMap[phaseId]?.[lessonId] || [];
}
