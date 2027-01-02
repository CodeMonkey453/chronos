export type ImageFrameMode = 'cover' | 'cover-top' | 'contain';

export interface ImageFrameSpec {
  mode: ImageFrameMode;
  /** Object-fit + Ausrichtungs-Klassen für `<img>`. */
  imgClass: string;
  /** Museums-/Archiv-Hintergrund für `contain`-Rahmen. */
  backdropClass: string;
  /** True, wenn das Foto den Rahmen randlos füllt (geeignet für Verlaufsschichten). */
  isFullBleed: boolean;
}

const COVER_SPEC: ImageFrameSpec = {
  mode: 'cover',
  imgClass: 'h-full w-full object-cover object-center',
  backdropClass: 'bg-[#121928]',
  isFullBleed: true,
};

const COVER_TOP_SPEC: ImageFrameSpec = {
  mode: 'cover-top',
  imgClass: 'h-full w-full object-cover object-top',
  backdropClass: 'bg-[#121928]',
  isFullBleed: true,
};

const CONTAIN_DARK_SPEC: ImageFrameSpec = {
  mode: 'contain',
  imgClass: 'h-full w-full object-contain p-2.5 sm:p-3',
  backdropClass: 'bg-[#121928]',
  isFullBleed: false,
};

const CONTAIN_PARCHMENT_SPEC: ImageFrameSpec = {
  mode: 'contain',
  imgClass: 'h-full w-full object-contain p-2.5 sm:p-3',
  backdropClass: 'bg-[#ECE5D7]',
  isFullBleed: false,
};

const CONTAIN_MUSEUM_LIGHT_SPEC: ImageFrameSpec = {
  mode: 'contain',
  imgClass: 'h-full w-full object-contain p-2.5 sm:p-3',
  backdropClass: 'bg-[#EFECE5] border border-hairline/70',
  isFullBleed: false,
};

const CONTAIN_CUTOUT_SPEC: ImageFrameSpec = {
  mode: 'contain',
  imgClass: 'h-full w-full object-contain p-3 sm:p-4 mix-blend-multiply',
  backdropClass: 'bg-[#F2ECE0] border border-hairline/70',
  isFullBleed: false,
};

const FRAME_SPEC_BY_FILENAME: Readonly<Record<string, ImageFrameSpec>> = {
  // Weiß freigestellte Studio-Aufnahmen & Holzschnitte → nahtlos auf Pergament
  'venus-willendorf.webp': CONTAIN_CUTOUT_SPEC,
  'caesar-elefanten-denar.webp': CONTAIN_CUTOUT_SPEC,
  'karl-silberdenar.webp': CONTAIN_CUTOUT_SPEC,
  'druckerpresse-holzschnitt.webp': CONTAIN_CUTOUT_SPEC,

  // Skizzen & helle Papiermotive → contain auf Pergament
  'leonardo-vitruv.webp': CONTAIN_PARCHMENT_SPEC,
  'leonardo-flugmaschine.webp': CONTAIN_PARCHMENT_SPEC,
  'watt-dampfmaschine.webp': CONTAIN_PARCHMENT_SPEC,

  // Hochformate & vollständige dunkle Exponate → contain auf Nachtschiefer
  'rosetta-stone.webp': CONTAIN_DARK_SPEC,
  'ostrakon-athen.webp': CONTAIN_DARK_SPEC,
  'apollo11-saturn-v.webp': CONTAIN_DARK_SPEC,

  // Porträts, Personengruppen & hohe Bauwerke → cover-top
  'caesar-tusculum.webp': COVER_TOP_SPEC,
  'versailles-1919.webp': COVER_TOP_SPEC,
  'apollo11-aldrin.webp': COVER_TOP_SPEC,
  'chartres-kathedrale.webp': COVER_TOP_SPEC,
  'aachen-pfalzkapelle.webp': COVER_TOP_SPEC,

  // Querformat-Fotografien & Panoramen → cover
  'gutenberg-bibel.webp': COVER_SPEC,
  'lascaux-hoehle.webp': COVER_SPEC,
  'stonehenge.webp': COVER_SPEC,
  'oetzi-kupferbeil.webp': COVER_SPEC,
  'gizeh-pyramiden.webp': COVER_SPEC,
  'parthenon-athen.webp': COVER_SPEC,
  'pompeji-vesuv.webp': COVER_SPEC,
  'pompeji-mosaik.webp': COVER_SPEC,
  'oseberg-wikingerschiff.webp': COVER_SPEC,
  'jelling-runenstein.webp': COVER_SPEC,
  'mittelalter-zunft-stadt.webp': COVER_SPEC,
  'stephenson-rocket.webp': COVER_SPEC,
  'wiener-kongress-1815.webp': COVER_SPEC,
  'paulskirche-1848.webp': COVER_SPEC,
  'ww1-schuetzengraben.webp': COVER_SPEC,

  // Batch 1 (Chronos 2.0): Göbekli Tepe, Reformation, Kolonialismus, Weimar
  'goebekli-tepe-anlage.webp': COVER_SPEC,
  'goebekli-tepe-relief.webp': CONTAIN_DARK_SPEC,
  'luther-95-thesen-1517.webp': CONTAIN_PARCHMENT_SPEC,
  'luther-cranach-1529.webp': COVER_TOP_SPEC,
  'berliner-konferenz-1884.webp': COVER_SPEC,
  'koloniales-afrika-1913.webp': CONTAIN_PARCHMENT_SPEC,
  'weimar-banknote-1923.webp': CONTAIN_PARCHMENT_SPEC,
  'weimar-waermehalle-1930.webp': COVER_TOP_SPEC,

  // Batch 2 (Chronos 2.0): Pest, Kolumbus, Franz. Revolution, Berliner Mauer
  'pest-tournai-1353.webp': COVER_SPEC,
  'pest-arzt-1656.webp': CONTAIN_PARCHMENT_SPEC,
  'kolumbus-waldseemueller-1507.webp': CONTAIN_PARCHMENT_SPEC,
  'kolumbus-brief-1493.webp': CONTAIN_PARCHMENT_SPEC,
  'bastille-sturm-1789.webp': COVER_SPEC,
  'menschenrechte-1789.webp': CONTAIN_DARK_SPEC,
  'berliner-mauer-bau-1961.webp': COVER_SPEC,
  'berliner-mauer-fall-1989.webp': COVER_TOP_SPEC,

  // Themen-Pfad „Das Römische Reich“ (4 neue Stationen + 2 Artefakte)
  'rom-lupa-capitolina.webp': CONTAIN_PARCHMENT_SPEC,
  'rom-forum-romanum.webp': COVER_SPEC,
  'rom-karthago-hafen.webp': COVER_SPEC,
  'rom-punische-muenze.webp': CONTAIN_DARK_SPEC,
  'rom-augustus-prima-porta.webp': CONTAIN_DARK_SPEC,
  'rom-ostia-thermopolium.webp': COVER_SPEC,
  'rom-limes-wachturm.webp': COVER_SPEC,
  'rom-porta-nigra.webp': COVER_TOP_SPEC,

  // Ausbau 1: Mesopotamien & Alexander der Große
  'meso-hammurapi-stele.webp': CONTAIN_MUSEUM_LIGHT_SPEC,
  'meso-zikkurat-ur.webp': COVER_SPEC,
  'alex-azara-herme.webp': CONTAIN_MUSEUM_LIGHT_SPEC,
  'alex-tetradrachm.webp': CONTAIN_PARCHMENT_SPEC,

  // Italien: Geschichte, Kirchen & Kunst
  'florenz-duomo-kuppel.webp': COVER_SPEC,
  'florenz-botticelli-venus.webp': COVER_SPEC,
  'rom-pantheon.webp': COVER_SPEC,
  'rom-petersdom-bernini.webp': COVER_TOP_SPEC,
  'rom-fontana-di-trevi.webp': COVER_SPEC,
  'venedig-san-marco.webp': COVER_TOP_SPEC,
  'venedig-dogenpalast.webp': COVER_SPEC,
  'italien-risorgimento-1861.webp': COVER_TOP_SPEC,
  'venedig-markusdom-pferde.webp': CONTAIN_DARK_SPEC,

  // Ausbau-Paket 1: Hanse & Chartres Nordrose
  'hanse-holstentor-luebeck.webp': COVER_TOP_SPEC,
  'hanse-bremer-kogge.webp': COVER_SPEC,
  'chartres-fensterrose.webp': CONTAIN_DARK_SPEC,

  // Ausbau-Paket 2: 19. Jahrhundert Artefakte
  'paulskirche-verfassung-1849.webp': CONTAIN_PARCHMENT_SPEC,
  'kongoakte-1885.webp': CONTAIN_DARK_SPEC,

  // Ausbau-Paket 3: 20. Jahrhundert Artefakte
  'versailler-vertrag-1919.webp': CONTAIN_PARCHMENT_SPEC,
  'berliner-mauer-segment.webp': COVER_SPEC,
};

function extractFilename(imageSrc: string): string {
  const withoutQuery = imageSrc.split(/[?#]/)[0] ?? imageSrc;
  const parts = withoutQuery.split('/');
  return parts[parts.length - 1]?.toLowerCase() ?? '';
}

/**
 * Liefert die geprüfte Bildrahmung für alle 30 lokalen historischen `.webp`-Dateien,
 * sodass Porträts nicht abgeschnitten werden und Hochformate/Münzpaare vollständig bleiben.
 */
export function getImageFrameSpec(imageSrc: string | undefined): ImageFrameSpec {
  if (!imageSrc) {
    return COVER_SPEC;
  }
  const filename = extractFilename(imageSrc);
  return FRAME_SPEC_BY_FILENAME[filename] ?? COVER_SPEC;
}
