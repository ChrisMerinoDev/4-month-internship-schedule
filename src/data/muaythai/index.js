/**
 * Combines all 4 blocks of the 16-week Muay Thai program.
 */

import { block1 } from './block1Foundations.js';
import { block2 } from './block2Combinations.js';
import { block3 } from './block3Power.js';
import { block4 } from './block4FightIQ.js';

export const MUAY_THAI_PROGRAM = [...block1, ...block2, ...block3, ...block4];
