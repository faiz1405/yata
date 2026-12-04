import * as migration_20261203_012232_initial from './20261203_012232_initial';
import * as migration_20261204_020225_add_localization_id_en from './20261204_020225_add_localization_id_en';

export const migrations = [
  {
    up: migration_20261203_012232_initial.up,
    down: migration_20261203_012232_initial.down,
    name: '20261203_012232_initial',
  },
  {
    up: migration_20261204_020225_add_localization_id_en.up,
    down: migration_20261204_020225_add_localization_id_en.down,
    name: '20261204_020225_add_localization_id_en'
  },
];
