import * as migration_20261130_093949_initial from './20261130_093949_initial';
import * as migration_20261130_155114_login_links from './20261130_155114_login_links';
import * as migration_20261130_161533_content from './20261130_161533_content';
import * as migration_20261130_162229_regroup_drop from './20261130_162229_regroup_drop';
import * as migration_20261130_162543_regroup_pages from './20261130_162543_regroup_pages';
import * as migration_20261202_070000_hero_word from './20261202_070000_hero_word';
import * as migration_20261202_090000_portrait_size from './20261202_090000_portrait_size';
import * as migration_20261202_100000_clarity_architect from './20261202_100000_clarity_architect';
import * as migration_20261211_155149_pre_assessment from './20261211_155149_pre_assessment';
import * as migration_20261226_195623_opening_and_about from './20261226_195623_opening_and_about';

export const migrations = [
  {
    up: migration_20261130_093949_initial.up,
    down: migration_20261130_093949_initial.down,
    name: '20261130_093949_initial',
  },
  {
    up: migration_20261130_155114_login_links.up,
    down: migration_20261130_155114_login_links.down,
    name: '20261130_155114_login_links',
  },
  {
    up: migration_20261130_161533_content.up,
    down: migration_20261130_161533_content.down,
    name: '20261130_161533_content',
  },
  {
    up: migration_20261130_162229_regroup_drop.up,
    down: migration_20261130_162229_regroup_drop.down,
    name: '20261130_162229_regroup_drop',
  },
  {
    up: migration_20261130_162543_regroup_pages.up,
    down: migration_20261130_162543_regroup_pages.down,
    name: '20261130_162543_regroup_pages',
  },
  {
    up: migration_20261202_070000_hero_word.up,
    down: migration_20261202_070000_hero_word.down,
    name: '20261202_070000_hero_word',
  },
  {
    up: migration_20261202_090000_portrait_size.up,
    down: migration_20261202_090000_portrait_size.down,
    name: '20261202_090000_portrait_size',
  },
  {
    up: migration_20261202_100000_clarity_architect.up,
    down: migration_20261202_100000_clarity_architect.down,
    name: '20261202_100000_clarity_architect',
  },
  {
    up: migration_20261211_155149_pre_assessment.up,
    down: migration_20261211_155149_pre_assessment.down,
    name: '20261211_155149_pre_assessment',
  },
  {
    up: migration_20261226_195623_opening_and_about.up,
    down: migration_20261226_195623_opening_and_about.down,
    name: '20261226_195623_opening_and_about'
  },
];
