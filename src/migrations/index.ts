import * as migration_20261130_093949_initial from './20261130_093949_initial';
import * as migration_20261130_155114_login_links from './20261130_155114_login_links';

export const migrations = [
  {
    up: migration_20261130_093949_initial.up,
    down: migration_20261130_093949_initial.down,
    name: '20261130_093949_initial',
  },
  {
    up: migration_20261130_155114_login_links.up,
    down: migration_20261130_155114_login_links.down,
    name: '20261130_155114_login_links'
  },
];
