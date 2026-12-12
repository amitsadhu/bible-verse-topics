'use strict';

// The 66 books of the Protestant canon: [name, OSIS id, chapters, extra aliases].
// Aliases are matched after lower-casing and removing dots and spaces.
const BOOKS = [
  ['Genesis', 'Gen', 50, ['gen', 'ge', 'gn']],
  ['Exodus', 'Exod', 40, ['exo', 'ex', 'exod']],
  ['Leviticus', 'Lev', 27, ['lev', 'le', 'lv']],
  ['Numbers', 'Num', 36, ['num', 'nu', 'nm', 'nb']],
  ['Deuteronomy', 'Deut', 34, ['deut', 'dt', 'deu', 'de']],
  ['Joshua', 'Josh', 24, ['josh', 'jos', 'jsh']],
  ['Judges', 'Judg', 21, ['judg', 'jdg', 'jg', 'jdgs']],
  ['Ruth', 'Ruth', 4, ['rth', 'ru']],
  ['1 Samuel', '1Sam', 31, ['1sam', '1sa', '1sm', '1s']],
  ['2 Samuel', '2Sam', 24, ['2sam', '2sa', '2sm', '2s']],
  ['1 Kings', '1Kgs', 22, ['1kgs', '1ki', '1kin', '1k']],
  ['2 Kings', '2Kgs', 25, ['2kgs', '2ki', '2kin', '2k']],
  ['1 Chronicles', '1Chr', 29, ['1chr', '1ch', '1chron']],
  ['2 Chronicles', '2Chr', 36, ['2chr', '2ch', '2chron']],
  ['Ezra', 'Ezra', 10, ['ezr', 'ez']],
  ['Nehemiah', 'Neh', 13, ['neh', 'ne']],
  ['Esther', 'Esth', 10, ['esth', 'est', 'es']],
  ['Job', 'Job', 42, ['jb']],
  ['Psalms', 'Ps', 150, ['psalm', 'ps', 'psa', 'pss', 'psm', 'pslm']],
  ['Proverbs', 'Prov', 31, ['prov', 'pro', 'prv', 'pr']],
  ['Ecclesiastes', 'Eccl', 12, ['eccl', 'ecc', 'eccles', 'ec', 'qoh']],
  ['Song of Solomon', 'Song', 8, ['song', 'songofsongs', 'sos', 'so', 'canticles', 'sng']],
  ['Isaiah', 'Isa', 66, ['isa', 'is']],
  ['Jeremiah', 'Jer', 52, ['jer', 'je', 'jr']],
  ['Lamentations', 'Lam', 5, ['lam', 'la']],
  ['Ezekiel', 'Ezek', 48, ['ezek', 'eze', 'ezk']],
  ['Daniel', 'Dan', 12, ['dan', 'da', 'dn']],
  ['Hosea', 'Hos', 14, ['hos', 'ho']],
  ['Joel', 'Joel', 3, ['jl']],
  ['Amos', 'Amos', 9, ['am']],
  ['Obadiah', 'Obad', 1, ['obad', 'ob']],
  ['Jonah', 'Jonah', 4, ['jon', 'jnh']],
  ['Micah', 'Mic', 7, ['mic', 'mc']],
  ['Nahum', 'Nah', 3, ['nah', 'na']],
  ['Habakkuk', 'Hab', 3, ['hab', 'hb']],
  ['Zephaniah', 'Zeph', 3, ['zeph', 'zep', 'zp']],
  ['Haggai', 'Hag', 2, ['hag', 'hg']],
  ['Zechariah', 'Zech', 14, ['zech', 'zec', 'zc']],
  ['Malachi', 'Mal', 4, ['mal', 'ml']],
  ['Matthew', 'Matt', 28, ['matt', 'mat', 'mt']],
  ['Mark', 'Mark', 16, ['mrk', 'mar', 'mk', 'mr']],
  ['Luke', 'Luke', 24, ['luk', 'lk']],
  ['John', 'John', 21, ['jn', 'jhn', 'joh']],
  ['Acts', 'Acts', 28, ['act', 'ac']],
  ['Romans', 'Rom', 16, ['rom', 'ro', 'rm']],
  ['1 Corinthians', '1Cor', 16, ['1cor', '1co']],
  ['2 Corinthians', '2Cor', 13, ['2cor', '2co']],
  ['Galatians', 'Gal', 6, ['gal', 'ga']],
  ['Ephesians', 'Eph', 6, ['eph', 'ephes']],
  ['Philippians', 'Phil', 4, ['phil', 'php', 'pp']],
  ['Colossians', 'Col', 4, ['col', 'co']],
  ['1 Thessalonians', '1Thess', 5, ['1thess', '1thes', '1th']],
  ['2 Thessalonians', '2Thess', 3, ['2thess', '2thes', '2th']],
  ['1 Timothy', '1Tim', 6, ['1tim', '1ti', '1tm']],
  ['2 Timothy', '2Tim', 4, ['2tim', '2ti', '2tm']],
  ['Titus', 'Titus', 3, ['tit', 'ti']],
  ['Philemon', 'Phlm', 1, ['philem', 'phlm', 'phm', 'pm']],
  ['Hebrews', 'Heb', 13, ['heb']],
  ['James', 'Jas', 5, ['jas', 'jm']],
  ['1 Peter', '1Pet', 5, ['1pet', '1pe', '1pt', '1p']],
  ['2 Peter', '2Pet', 3, ['2pet', '2pe', '2pt', '2p']],
  ['1 John', '1John', 5, ['1jn', '1jhn', '1jo', '1j']],
  ['2 John', '2John', 1, ['2jn', '2jhn', '2jo', '2j']],
  ['3 John', '3John', 1, ['3jn', '3jhn', '3jo', '3j']],
  ['Jude', 'Jude', 1, ['jud', 'jd']],
  ['Revelation', 'Rev', 22, ['rev', 're', 'rv', 'revelations', 'apocalypse']],
];

const key = (s) => s.toLowerCase().replace(/[.\s]/g, '');

const INDEX = new Map();
BOOKS.forEach(([name, osis, chapters, aliases], i) => {
  const book = { name, osis, chapters, order: i + 1 };
  for (const a of [name, osis, ...aliases]) INDEX.set(key(a), book);
});

// "1st", "first", "I" and friends in front of a numbered book.
const ORDINALS = [
  [/^(1st|first|i)(?=[a-z])/, '1'],
  [/^(2nd|second|ii)(?=[a-z])/, '2'],
  [/^(3rd|third|iii)(?=[a-z])/, '3'],
];

function findBook(text) {
  let k = key(text);
  if (INDEX.has(k)) return INDEX.get(k);
  for (const [re, n] of ORDINALS) {
    const alt = k.replace(re, n);
    if (alt !== k && INDEX.has(alt)) return INDEX.get(alt);
  }
  return null;
}

module.exports = { BOOKS, findBook };
