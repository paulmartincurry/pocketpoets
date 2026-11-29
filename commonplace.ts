// =============================================================================
// THE COMMONPLACE BOOK
// -----------------------------------------------------------------------------
// A commonplace book is where a reader copies out lines worth keeping. Every prop
// on the mountain that quotes a real line is an entry. Examine it, and at the moment
// the line itself is on screen it is copied into the book. The book then says whose
// line it was, which the prop never does.
//
// ENTRIES lists which props count (screen, the name shown in the dialogue box) and
// the source the book prints. The line is never stored here: the book records what
// the game actually showed the Reader. `only` marks the real line where a prop shows
// more than one quotation.
//
// 28 Nov 2026: every entry was examined in the built game. Out went labels, titles and
// jokes (a crate stamp, a menu slip, a book spine) and three exact repeats, which left 75.
// A new quoting prop is not in the book until it is added here with its source.
// =============================================================================

export const CANTOS: { id: string; name: string; screens: string[] }[] = [
  { id: 'HARBOR', name: 'The Harbor', screens: ['HARBOR', 'BOATHOUSE'] },
  { id: 'TOWN', name: 'The Town', screens: ['TOWN', 'CAFE_DE_FLORE', 'SHAKESPEARE_CO', 'RENTED_ROOM', 'LYRIC_SANCTUARY', 'LUNCH_COUNTER', 'NIGHTINGALE'] },
  { id: 'CLIFFS', name: 'The Cliffs', screens: ['CLIFFS', 'FORGE', 'BLUE_HOUSE'] },
  { id: 'RUINS', name: 'The Ruins', screens: ['RUINS', 'MOUNTAIN_GOAT', 'LIBRARY'] },
  { id: 'TREELINE', name: 'The Treeline', screens: ['TREELINE', 'WHITE_HOUSE', 'KITCHEN', 'HERMITAGE', 'GRAVEYARD'] },
  { id: 'SUMMIT', name: 'The Summit', screens: ['SUMMIT'] },
];

type Row = [screen: string, name: string, source: string, only?: string];
const ENTRIES: Row[] = [
  ['HARBOR', 'SKIFF', 'Walt Whitman, Passage to India', 'farther'],
  ['HARBOR', 'CRATES', 'John Masefield, Cargoes', 'Sandalwood'],
  ['HARBOR', 'SIGNPOST', 'Walt Whitman, Song of the Open Road', 'Allons'],
  ['HARBOR', 'CROSSING-BAR LIGHTHOUSE', 'Alfred Tennyson, Crossing the Bar'],
  ['BOATHOUSE', 'CRIMSON CRAB', 'T. S. Eliot, The Love Song of J. Alfred Prufrock'],
  ['TOWN', 'PARK BENCH', 'Rainer Maria Rilke, Der Panther'],
  ['TOWN', 'GINGER CAT', 'Christopher Smart, Jubilate Agno'],
  ['TOWN', 'GAS STREETLAMP', 'T. S. Eliot, The Love Song of J. Alfred Prufrock'],
  ['CAFE_DE_FLORE', 'MARBLE BISTRO TABLE', 'Guillaume Apollinaire, Les Mamelles de Tirésias'],
  ['RENTED_ROOM', 'CARVED WALNUT BED', 'Charles Baudelaire, Au Lecteur'],
  ['RENTED_ROOM', 'MANTELPIECE & REMEDY', 'Charles Baudelaire, L’Horloge'],
  ['LUNCH_COUNTER', 'VINTAGE JUKEBOX', 'Langston Hughes, The Weary Blues'],
  ['LUNCH_COUNTER', 'ICE CREAM SUNDAE', 'Wallace Stevens, The Emperor of Ice-Cream'],
  ['NIGHTINGALE', 'ANTIQUE SONGBOOK', 'Paul Laurence Dunbar, Sympathy'],
  ['NIGHTINGALE', 'BRASS SCONCE', 'Gertrude Stein, Sacred Emily'],
  ['CLIFFS', 'SEA BOULDER', 'Matthew Arnold, Dover Beach'],
  ['CLIFFS', 'THE LAMB', 'William Blake, The Lamb'],
  ['CLIFFS', 'LIMESTONE BENCH', 'Antonio Machado, Proverbios y cantares'],
  ['CLIFFS', 'THE TYGER', 'William Blake, The Tyger'],
  ['CLIFFS', 'COASTAL CAIRN', 'Robinson Jeffers, Hurt Hawks'],
  ['CLIFFS', "SHIP'S LANTERN", 'Samuel Taylor Coleridge, The Rime of the Ancient Mariner'],
  ['CLIFFS', 'ANVIL', 'William Blake, The Tyger'],
  ['CLIFFS', 'BRINDED COW', 'Gerard Manley Hopkins, Pied Beauty'],
  ['CLIFFS', 'CITRUS TREE', 'Johann Wolfgang von Goethe, Mignon'],
  ['CLIFFS', 'THE WINDHOVER', 'Gerard Manley Hopkins, The Windhover'],
  ['CLIFFS', 'BRASS TELESCOPE', 'John Keats, On First Looking into Chapman’s Homer'],
  ['RUINS', 'WHITE MOUNTAIN GOAT', 'Virgil, Eclogue I'],
  ['RUINS', 'SUNFLOWER', 'William Blake, Ah! Sun-flower'],
  ['RUINS', 'LOAF AND JUG', 'Omar Khayyám, Rubáiyát (tr. Edward FitzGerald)'],
  ['RUINS', 'ANCIENT RED OAK TREE', 'Horace, Odes I.11'],
  ['RUINS', 'ARCHED ROMAN LIMESTONE BRIDGE', 'Guillaume Apollinaire, Le Pont Mirabeau'],
  ['RUINS', 'FALLEN TRAVERTINE COLUMN DRUMS', 'Percy Bysshe Shelley, Ozymandias'],
  ['RUINS', 'WET BLACK BOUGH', 'Ezra Pound, In a Station of the Metro'],
  ['RUINS', 'CALLIGRAPHY DESK', 'Matsuo Bashō (tr. Lafcadio Hearn)'],
  ['RUINS', 'ARCHAIC TORSO', 'Rainer Maria Rilke, Archaïscher Torso Apollos'],
  ['RUINS', 'LILACS', 'T. S. Eliot, The Waste Land'],
  ['MOUNTAIN_GOAT', 'THE GREAT HEARTH & KETTLE', 'François Villon, Ballade des dames du temps jadis'],
  ['LIBRARY', 'ROLLING LADDER', 'Stéphane Mallarmé, Un coup de dés'],
  ['LIBRARY', 'CELESTIAL GLOBE', 'John Donne, A Valediction: Forbidding Mourning'],
  ['LIBRARY', "MOORE'S READING LECTERN", 'Marianne Moore, Poetry'],
  ['TREELINE', 'THE CARRIAGE', 'Emily Dickinson, Because I could not stop for Death'],
  ['TREELINE', 'THE LITTLE HORSE', 'Robert Frost, Stopping by Woods on a Snowy Evening'],
  ['TREELINE', 'BENT BIRCH', 'Robert Frost, Birches'],
  ['TREELINE', 'THE FORK', 'Robert Frost, The Road Not Taken'],
  ['TREELINE', 'SNOW-DUSTED PINE', 'Robert Frost, Dust of Snow'],
  ['TREELINE', 'THE SNOW MAN', 'Wallace Stevens, The Snow Man'],
  ['TREELINE', 'THE BELL', 'John Donne, Meditation XVII'],
  ['TREELINE', 'SILAS, THE HIRED MAN', 'Robert Frost, The Death of the Hired Man'],
  ['TREELINE', 'ONE WHO DIED FOR BEAUTY', 'Emily Dickinson, I died for Beauty'],
  ['TREELINE', 'ONE WHO DIED FOR TRUTH', 'Emily Dickinson, I died for Beauty'],
  ['TREELINE', 'THE THING WITH FEATHERS', 'Emily Dickinson, “Hope” is the thing with feathers'],
  ['WHITE_HOUSE', 'TOWN WINDOW', 'Emily Dickinson, Because I could not stop for Death'],
  ['WHITE_HOUSE', 'WALNUT BED', 'Emily Dickinson, I heard a Fly buzz — when I died'],
  ['WHITE_HOUSE', 'GARDEN WINDOW', 'Emily Dickinson, I taste a liquor never brewed'],
  ['HERMITAGE', 'RIVER-STONE HEARTH', 'Samuel Taylor Coleridge, Frost at Midnight'],
  ['HERMITAGE', "COLERIDGE'S DESK", 'Samuel Taylor Coleridge, Kubla Khan'],
  ['HERMITAGE', 'FIREWOOD CRADLE', 'Henry David Thoreau, Walden'],
  ['HERMITAGE', 'PINE BOOKSHELF', 'Henry David Thoreau, Walden'],
  ['GRAVEYARD', 'SELIMA', 'Thomas Gray, Ode on the Death of a Favourite Cat'],
  ['GRAVEYARD', 'LUCINDA MATLOCK', 'Edgar Lee Masters, Spoon River Anthology'],
  ['GRAVEYARD', 'MAUSOLEUM GUARDIANS', 'Thomas Gray, Elegy Written in a Country Churchyard'],
  ['GRAVEYARD', 'THE LADY OF SHALOTT', 'Alfred Tennyson, The Lady of Shalott'],
  ['GRAVEYARD', 'PORPHYRIA', 'Robert Browning, Porphyria’s Lover'],
  ['GRAVEYARD', 'LUCY', 'William Wordsworth, She dwelt among the untrodden ways'],
  ['GRAVEYARD', 'LYCIDAS', 'John Milton, Lycidas'],
  ['GRAVEYARD', 'BARBARA ALLEN', 'Traditional ballad, Barbara Allen'],
  ['SUMMIT', 'GRECIAN URN', 'John Keats, Ode on a Grecian Urn'],
  ['SUMMIT', 'APPLE ON THE TOP BOUGH', 'Sappho (tr. Dante Gabriel Rossetti)'],
  ['SUMMIT', 'THE FORBIDDEN TREE', 'John Milton, Paradise Lost'],
  ['SUMMIT', 'VIEWING TERRACE', 'Dante, Inferno XXXIV'],
  ['SUMMIT', 'STAGE RAILING', 'William Shakespeare, The Tempest'],
  ['SUMMIT', 'TABLET OVER THE GATE', 'Dante, Inferno III (tr. Henry Francis Cary)'],
  ['SUMMIT', 'THE DARK WOOD', 'Dante, Inferno I (tr. Henry Wadsworth Longfellow)'],
  ['SUMMIT', 'NIGHTINGALE', 'John Keats, Ode to a Nightingale'],
  ['SUMMIT', 'YORICK', 'William Shakespeare, Hamlet'],
];

// GIVEN BY HAND. A poet you recruit gives you one line; it cannot be found on a prop.
// Poets in the public domain give their own (in the original where the English is still
// protected). Five are still in copyright everywhere (Oliver, Darwish, Angelou, Bukowski,
// Plath), so each gives a line by a poet they are on record as loving, and the book says so.
// Wording checked against a text for Waley, Whinfield and Wharton; the rest are from memory
// and want a read against an edition.
type Gift = [poetId: string, line: string, source: string, carriedBy?: string];
const GIFTS: Gift[] = [
  ['WHITMAN', 'I loafe and invite my soul, / I lean and loafe at my ease observing a spear of summer grass.', 'Walt Whitman, Song of Myself'],
  ['MARY_OLIVER', 'Whoever you are, now I place my hand upon you, that you be my poem.', 'Walt Whitman, To You', 'Mary Oliver'],
  ['DARWISH', 'Córdoba. / Lejana y sola.', 'Federico García Lorca, Canción de jinete', 'Mahmoud Darwish'],
  ['HUGHES', 'My soul has grown deep like the rivers.', 'Langston Hughes, The Negro Speaks of Rivers'],
  ['RUMI', 'Hearken to the reed-flute, how it complains, / Lamenting its banishment from its home.', 'Rumi, Masnavi (tr. E. H. Whinfield)'],
  ['NERUDA', 'Puedo escribir los versos más tristes esta noche.', 'Pablo Neruda, Poema 20'],
  ['LORCA', 'La luna vino a la fragua / con su polisón de nardos.', 'Federico García Lorca, Romance de la luna, luna'],
  ['ANGELOU', 'When, in disgrace with fortune and men’s eyes, / I all alone beweep my outcast state.', 'William Shakespeare, Sonnet 29', 'Maya Angelou'],
  ['BLAKE', 'The road of excess leads to the palace of wisdom.', 'William Blake, The Marriage of Heaven and Hell'],
  ['BAUDELAIRE', 'Là, tout n’est qu’ordre et beauté, / Luxe, calme et volupté.', 'Charles Baudelaire, L’Invitation au voyage'],
  ['BASHO', 'Natsukusa ya / tsuwamonodomo ga / yume no ato.', 'Matsuo Bashō, Oku no Hosomichi'],
  ['LI_BAI', 'While my hair was still cut straight across my forehead / I played about the front gate, pulling flowers.', 'Li Bai, The River-Merchant’s Wife (tr. Ezra Pound)'],
  ['SOR_JUANA', 'Este, que ves, engaño colorido.', 'Sor Juana Inés de la Cruz, A su retrato'],
  ['BUKOWSKI', 'A cup of wine, under the flowering trees; / I drink alone, for no friend is near.', 'Li Bai, Drinking Alone by Moonlight (tr. Arthur Waley)', 'Charles Bukowski'],
  ['FROST', 'The best way out is always through.', 'Robert Frost, A Servant to Servants'],
  ['DICKINSON', 'The Soul selects her own Society — / Then — shuts the Door.', 'Emily Dickinson, The Soul selects her own Society'],
  ['POE', 'Deep into that darkness peering, long I stood there wondering, fearing.', 'Edgar Allan Poe, The Raven'],
  ['PLATH', 'Things fall apart; the centre cannot hold.', 'W. B. Yeats, The Second Coming', 'Sylvia Plath'],
  ['THOREAU', 'Heaven is under our feet as well as over our heads.', 'Henry David Thoreau, Walden'],
  ['SAPPHO', 'Evening, thou that bringest all that bright morning scattered.', 'Sappho (tr. Henry Thornton Wharton)'],
  ['SHAKESPEARE', 'Love is not love / Which alters when it alteration finds.', 'William Shakespeare, Sonnet 116'],
  ['KEATS', 'I am certain of nothing but of the holiness of the Heart’s affections and the truth of Imagination.', 'John Keats, letter to Benjamin Bailey'],
  ['DANTE', 'There is no greater sorrow / Than to be mindful of the happy time / In misery.', 'Dante, Inferno V (tr. Henry Wadsworth Longfellow)'],
];
export const GIVEN_CANTO = 'GIVEN';
export const givenKey = (poetId: string): string => `${GIVEN_CANTO}:${poetId}`;
export const GIVEN: Record<string, { line: string; source: string; carriedBy?: string }> = Object.fromEntries(
  GIFTS.map(([id, line, source, carriedBy]) => [id, { line, source, carriedBy }]),
);

/** True when a line of dialogue quotes verse (opens a quotation of some length). */
export const quotesVerse = (text: string): boolean => /[“"'‘][A-ZÀ-Ý][^“”"]{14,}/.test(text);

export interface CommonplaceEntry {
  key: string; // SCREEN:NAME
  canto: string;
  title: string;
  source: string;
  only?: string;
}

export const commonplaceKey = (screen: string, speakerName: string): string => `${screen}:${speakerName.toUpperCase()}`;

const cantoOf = (screen: string): string => CANTOS.find((c) => c.screens.includes(screen))?.id ?? 'HARBOR';

const all: CommonplaceEntry[] = ENTRIES.map(([screen, name, source, only]) => ({ key: commonplaceKey(screen, name), canto: cantoOf(screen), title: name, source, only }));
const given: CommonplaceEntry[] = GIFTS.map(([id, , source, carriedBy]) => ({
  key: givenKey(id),
  canto: GIVEN_CANTO,
  title: id.replace(/_/g, ' '),
  source: carriedBy ? `${source}. Carried by ${carriedBy}.` : source,
}));
/** The lines found on the mountain, canto by canto, then the lines given by hand. */
export const COMMONPLACE: CommonplaceEntry[] = [...CANTOS.flatMap((c) => all.filter((e) => e.canto === c.id)), ...given];
const BY_KEY = new Map(COMMONPLACE.map((e) => [e.key, e]));
export const COMMONPLACE_KEYS = new Set(BY_KEY.keys());

/** Is this the line the book copies from this prop? (Not its description, and not a second quotation.) */
export const isBookLine = (key: string, text: string): boolean => {
  const e = BY_KEY.get(key);
  if (!e) return false;
  if (e.canto === GIVEN_CANTO) return text.length > 0;
  return e.only ? text.includes(e.only) : quotesVerse(text);
};

/** What the Reader has really copied out: known entries with their line, nothing else (old saves held placeholders). */
export const copiedOut = (found: Record<string, string>): CommonplaceEntry[] => COMMONPLACE.filter((e) => !!found[e.key] && isBookLine(e.key, found[e.key]));
