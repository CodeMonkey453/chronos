import type { ContentTheme, CountryId } from '../types/domain.ts';

export interface ContentTagEntry {
  countries: readonly CountryId[];
  themes: readonly ContentTheme[];
}

export const LESSON_TAGS: Readonly<Record<string, ContentTagEntry>> = {
  'lascaux-hoehlenkunst': {
    countries: ['frankreich'],
    themes: ['geschichte', 'kunstgeschichte'],
  },
  'neolithische-revolution': {
    countries: ['grossbritannien', 'italien', 'deutschland_oesterreich'],
    themes: ['geschichte', 'alltag'],
  },
  'goebekli-tepe': {
    countries: ['naher_osten'],
    themes: ['geschichte', 'kirchen_religion'],
  },
  'mesopotamien-keilschrift': {
    countries: ['naher_osten'],
    themes: ['geschichte', 'alltag', 'sprache'],
  },
  'aegypten-pyramiden': {
    countries: ['aegypten'],
    themes: ['geschichte', 'sehenswuerdigkeiten', 'alltag'],
  },
  'athen-demokratie': {
    countries: ['griechenland'],
    themes: ['geschichte', 'alltag'],
  },
  'alexander-hellenismus': {
    countries: ['griechenland', 'aegypten', 'naher_osten'],
    themes: ['geschichte'],
  },
  'rom-gruendung-republik': {
    countries: ['italien'],
    themes: ['geschichte', 'sehenswuerdigkeiten'],
  },
  'rom-hannibal-punische-kriege': {
    countries: ['italien', 'global'],
    themes: ['geschichte'],
  },
  'caesar-rubikon': {
    countries: ['italien'],
    themes: ['geschichte'],
  },
  'rom-augustus-kaiserzeit': {
    countries: ['italien'],
    themes: ['geschichte', 'alltag', 'sehenswuerdigkeiten'],
  },
  'pompeji-vesuv': {
    countries: ['italien'],
    themes: ['geschichte', 'alltag', 'sehenswuerdigkeiten', 'kunstgeschichte'],
  },
  'rom-limes-ende-westreich': {
    countries: ['italien', 'deutschland_oesterreich'],
    themes: ['geschichte', 'sehenswuerdigkeiten'],
  },
  'karl-der-grosse': {
    countries: ['deutschland_oesterreich', 'frankreich'],
    themes: ['geschichte', 'kirchen_religion'],
  },
  'wikinger-seefahrt': {
    countries: ['nordeuropa'],
    themes: ['geschichte', 'alltag'],
  },
  'hochmittelalter-kathedralen': {
    countries: ['frankreich', 'deutschland_oesterreich'],
    themes: ['geschichte', 'kirchen_religion', 'kunstgeschichte', 'sehenswuerdigkeiten'],
  },
  'pest-spaetmittelalter': {
    countries: ['italien', 'frankreich', 'deutschland_oesterreich', 'global'],
    themes: ['geschichte', 'alltag'],
  },
  'gutenberg-buchdruck': {
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte', 'alltag', 'sprache'],
  },
  'leonardo-renaissance': {
    countries: ['italien', 'frankreich'],
    themes: ['geschichte', 'kunstgeschichte'],
  },
  'reformation-1517': {
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte', 'kirchen_religion'],
  },
  'kolumbus-amerikas-1492': {
    countries: ['amerika', 'global'],
    themes: ['geschichte'],
  },
  'industrielle-revolution': {
    countries: ['grossbritannien', 'deutschland_oesterreich'],
    themes: ['geschichte', 'alltag'],
  },
  'aufklaerung-franzoesische-revolution': {
    countries: ['frankreich'],
    themes: ['geschichte'],
  },
  'wiener-kongress-1848': {
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte'],
  },
  'kolonialismus-berliner-konferenz': {
    countries: ['deutschland_oesterreich', 'global'],
    themes: ['geschichte'],
  },
  'erster-weltkrieg': {
    countries: ['deutschland_oesterreich', 'frankreich', 'grossbritannien', 'global'],
    themes: ['geschichte'],
  },
  'weimarer-republik-krise': {
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte', 'alltag'],
  },
  'mondlandung-1969': {
    countries: ['amerika', 'global'],
    themes: ['geschichte'],
  },
  'kalter-krieg-berliner-mauer': {
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte', 'sehenswuerdigkeiten'],
  },
  'italien-florenz-renaissance': {
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
  },
  'italien-rom-petersdom-barock': {
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
  },
  'italien-venedig-markusdom': {
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
  },
  'italien-risorgimento-1861': {
    countries: ['italien'],
    themes: ['geschichte', 'alltag'],
  },
  'italien-sprache-kultur': {
    countries: ['italien'],
    themes: ['sprache', 'sehenswuerdigkeiten', 'kunstgeschichte', 'alltag'],
  },
  'mittelalter-hanse': {
    countries: ['deutschland_oesterreich', 'nordeuropa', 'grossbritannien'],
    themes: ['geschichte', 'alltag', 'sehenswuerdigkeiten'],
  },
};

export const ARTIFACT_TAGS: Readonly<Record<string, ContentTagEntry>> = {
  'art-venus-willendorf': {
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte', 'kunstgeschichte'],
  },
  'art-goebekli-pfeiler': {
    countries: ['naher_osten'],
    themes: ['geschichte', 'kirchen_religion'],
  },
  'art-oetzi-rekonstruktion': {
    countries: ['italien', 'deutschland_oesterreich'],
    themes: ['geschichte', 'alltag'],
  },
  'art-kodex-hammurapi': {
    countries: ['naher_osten'],
    themes: ['geschichte', 'sprache'],
  },
  'art-stein-von-rosette': {
    countries: ['aegypten'],
    themes: ['geschichte', 'sprache'],
  },
  'art-ostrakon-athen': {
    countries: ['griechenland'],
    themes: ['geschichte', 'alltag'],
  },
  'art-alexander-azara': {
    countries: ['griechenland', 'italien'],
    themes: ['geschichte', 'kunstgeschichte'],
  },
  'art-lupa-capitolina': {
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte', 'sehenswuerdigkeiten'],
  },
  'art-caesar-denar': {
    countries: ['italien'],
    themes: ['geschichte'],
  },
  'art-augustus-prima-porta': {
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte'],
  },
  'art-pompeji-mosaik': {
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte', 'alltag'],
  },
  'art-karl-silberdenar': {
    countries: ['deutschland_oesterreich', 'frankreich'],
    themes: ['geschichte'],
  },
  'art-jelling-runenstein': {
    countries: ['nordeuropa'],
    themes: ['geschichte', 'kirchen_religion', 'sprache'],
  },
  'art-pest-arzt-1656': {
    countries: ['italien', 'deutschland_oesterreich'],
    themes: ['geschichte', 'alltag'],
  },
  'art-gutenberg-bibel': {
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte', 'kirchen_religion', 'sprache'],
  },
  'art-leonardo-vitruv': {
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte'],
  },
  'art-luther-thesen-1517': {
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte', 'kirchen_religion'],
  },
  'art-waldseemueller-1507': {
    countries: ['deutschland_oesterreich', 'amerika', 'global'],
    themes: ['geschichte'],
  },
  'art-stephenson-rocket': {
    countries: ['grossbritannien'],
    themes: ['geschichte', 'alltag'],
  },
  'art-menschenrechte-1789': {
    countries: ['frankreich'],
    themes: ['geschichte'],
  },
  'art-weimar-banknote-1923': {
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte', 'alltag'],
  },
  'art-apollo11-aufnahme': {
    countries: ['amerika', 'global'],
    themes: ['geschichte'],
  },
  'art-florenz-brunelleschi-kuppel': {
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
  },
  'art-rom-pantheon-kuppel': {
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
  },
  'art-venedig-markusdom-pferde': {
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
  },
  'art-bremer-kogge': {
    countries: ['deutschland_oesterreich', 'nordeuropa'],
    themes: ['geschichte', 'alltag', 'sehenswuerdigkeiten'],
  },
  'art-chartres-fensterrose': {
    countries: ['frankreich'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
  },
  'art-paulskirchenverfassung-1849': {
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte', 'alltag'],
  },
  'art-kongoakte-1885': {
    countries: ['deutschland_oesterreich', 'global'],
    themes: ['geschichte'],
  },
  'art-versailler-vertrag-1919': {
    countries: ['deutschland_oesterreich', 'frankreich', 'grossbritannien', 'global'],
    themes: ['geschichte'],
  },
  'art-berliner-mauer-segment': {
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte', 'sehenswuerdigkeiten'],
  },
};

export const PATH_TAGS: Readonly<Record<string, ContentTagEntry>> = {
  'ur-fruehgeschichte': {
    countries: ['frankreich', 'grossbritannien', 'naher_osten', 'italien'],
    themes: ['geschichte', 'kunstgeschichte'],
  },
  'aegypten-griechenland': {
    countries: ['aegypten', 'griechenland', 'naher_osten'],
    themes: ['geschichte', 'sehenswuerdigkeiten'],
  },
  'roemisches-reich': {
    countries: ['italien', 'deutschland_oesterreich'],
    themes: ['geschichte', 'alltag', 'sehenswuerdigkeiten'],
  },
  'italien-kultur': {
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten', 'alltag', 'sprache'],
  },
  mittelalter: {
    countries: ['deutschland_oesterreich', 'frankreich', 'nordeuropa', 'grossbritannien', 'italien'],
    themes: ['geschichte', 'kirchen_religion', 'kunstgeschichte', 'alltag'],
  },
  'fruehe-neuzeit': {
    countries: ['deutschland_oesterreich', 'italien', 'amerika', 'global'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion'],
  },
  'jahrhundert-19': {
    countries: ['frankreich', 'grossbritannien', 'deutschland_oesterreich', 'global'],
    themes: ['geschichte', 'alltag'],
  },
  'weltkrieg-weimar': {
    countries: ['deutschland_oesterreich', 'frankreich', 'grossbritannien', 'global'],
    themes: ['geschichte', 'alltag'],
  },
  'kalter-krieg-raumfahrt': {
    countries: ['deutschland_oesterreich', 'amerika', 'global'],
    themes: ['geschichte', 'sehenswuerdigkeiten'],
  },
};
