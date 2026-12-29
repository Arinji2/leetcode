class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
          let finalString = "";
  for (const word of strs) {
    let length = word.length;
    finalString += `${length}#${word}`;
  }

  return finalString;

    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
          let finalWords = new Array();
  let index = 0;
  while (index < str.length) {
    let sepIndex = str.indexOf("#", index);
    let lengthStr = str.substring(index, sepIndex);
    let length = Number(lengthStr);

    let wordStart = sepIndex + 1;
    let wordEnd = wordStart + length;

    let word = str.substring(wordStart, wordEnd);
    finalWords.push(word);
    index = wordEnd;
  }

  return finalWords;

    }
}
