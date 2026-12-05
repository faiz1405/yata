import * as migration_20261203_012232_initial from './20261203_012232_initial';
import * as migration_20261204_020225_add_localization_id_en from './20261204_020225_add_localization_id_en';
import * as migration_20261205_042741_add_home_page_global from './20261205_042741_add_home_page_global';

export const migrations = [
  {
    up: migration_20261203_012232_initial.up,
    down: migration_20261203_012232_initial.down,
    name: '20261203_012232_initial',
  },
  {
    up: migration_20261204_020225_add_localization_id_en.up,
    down: migration_20261204_020225_add_localization_id_en.down,
    name: '20261204_020225_add_localization_id_en',
  },
  {
    up: migration_20261205_042741_add_home_page_global.up,
    down: migration_20261205_042741_add_home_page_global.down,
    name: '20261205_042741_add_home_page_global'
  },
];
