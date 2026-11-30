import * as migration_20261130_093949_initial from './20261130_093949_initial';

export const migrations = [
  {
    up: migration_20261130_093949_initial.up,
    down: migration_20261130_093949_initial.down,
    name: '20261130_093949_initial'
  },
];
