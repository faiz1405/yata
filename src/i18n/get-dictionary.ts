import type { Locale } from './config'
import { EN_DICTIONARY } from './dictionaries/en'
import { ID_DICTIONARY } from './dictionaries/id'
import type { YataDictionary } from './types'

const DICTIONARIES: Record<Locale, YataDictionary> = {
	id: ID_DICTIONARY,
	en: EN_DICTIONARY,
}

export const getDictionary = (locale: Locale): YataDictionary => {
	return DICTIONARIES[locale] ?? ID_DICTIONARY
}
