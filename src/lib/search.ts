// The search box on a list. A student types what they have in mind, not the
// listing's exact spelling: "turkish" should find "Türkiye", "nurse" should
// find "Nursing". Every word typed has to be found, in any order.

// Country and people names that share too few letters for the prefix rule below.
const SAME: string[][] = [
  ["turkey", "turkish", "turkiye", "turkic"],
  ["spain", "spanish", "spaniard"],
  ["france", "french"],
  ["netherlands", "dutch", "holland"],
  ["greece", "greek", "hellenic"],
  ["philippines", "filipino", "filipina", "pilipino"],
  ["ireland", "irish"],
  ["poland", "polish"],
  ["wales", "welsh"],
  ["switzerland", "swiss"],
  ["denmark", "danish"],
  ["finland", "finnish"],
  ["thailand", "thai"],
  ["britain", "british", "uk", "england", "english"],
  ["scotland", "scottish", "scots"],
  ["china", "chinese"],
  ["japan", "japanese"],
  ["vietnam", "vietnamese"],
  ["portugal", "portuguese"],
  ["lebanon", "lebanese"],
  ["iran", "iranian", "persian"],
  ["armenia", "armenian"],
  ["hispanic", "latino", "latina", "latinx", "latine"],
  ["black", "african american"],
  ["native american", "american indian", "indigenous", "tribal"],
  ["lgbtq", "lgbt", "gay", "queer"],
  ["veteran", "military", "army", "navy", "air force", "marine"],
  ["mom", "mother", "mothers", "moms"],
  ["cs", "computer science"],
  ["stem", "science technology engineering"],
];

// Lower case, accents removed, anything but letters and digits turned into a space.
export const plain = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    // One word, so "mexican" does not find every New Mexico foundation.
    .replace(/\bnew mexico\b/g, "newmexico")
    .trim();

// Two words count as the same when they start alike for long enough:
// "turkish" and "turkiye", "nurse" and "nursing", "mexican" and "mexico".
// Short words must match from the start ("art" finds "arts", not "Martin").
function alike(typed: string, word: string): boolean {
  if (word.startsWith(typed)) return true;
  if (typed.length < 4 || word.length < 4) return false;
  const need = Math.max(4, Math.min(typed.length, word.length) - 2);
  let same = 0;
  while (same < typed.length && same < word.length && typed[same] === word[same]) same += 1;
  return same >= need;
}

/**
 * Turns what was typed into a test for one listing's text. The text passed to
 * the test must already be through plain().
 */
export function searcher(typed: string): ((text: string) => boolean) | null {
  const q = plain(typed);
  if (!q) return null;
  const tokens = q.split(" ");
  // For each word typed: the other spellings that mean the same thing.
  const options = tokens.map((t) => {
    const group = SAME.find((g) => g.includes(t));
    return group ? group : [t];
  });
  return (text: string) => {
    const words = text.split(" ");
    return options.every((alts, i) => {
      // The words as typed, anywhere in the text, always count.
      if (text.includes(tokens[i])) return true;
      return alts.some((alt) => (alt.includes(" ") ? text.includes(alt) : words.some((w) => alike(alt, w))));
    });
  };
}
