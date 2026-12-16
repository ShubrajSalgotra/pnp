import type { Topic } from '../scenes';
import { WORLD } from './world';
import { SPECIAL } from './special';
import { MATE } from './mate';
import { TACTICS } from './tactics';
import { OPENING } from './opening';

/** The topics taught as games, by module id. Others are still read. */
export const TOPICS: Record<string, Topic> = {
  l1m1: WORLD,
  l1m2: SPECIAL,
  l1m3: MATE,
  l1m4: TACTICS,
  l1m5: OPENING
};
