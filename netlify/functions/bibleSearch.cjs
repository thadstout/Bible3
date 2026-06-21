const VERSES = [
  { ref:'Genesis 1:1', text:'In the beginning God created the heaven and the earth.' },
  { ref:'Psalm 12:6', text:'The words of the LORD are pure words: as silver tried in a furnace of earth, purified seven times.' },
  { ref:'Psalm 119:105', text:'Thy word is a lamp unto my feet, and a light unto my path.' },
  { ref:'Proverbs 3:5-6', text:'Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.' },
  { ref:'Isaiah 55:11', text:'So shall my word be that goeth forth out of my mouth: it shall not return unto me void...' },
  { ref:'Matthew 22:37-39', text:'Jesus said unto him, Thou shalt love the Lord thy God with all thy heart... Thou shalt love thy neighbour as thyself.' },
  { ref:'John 1:1-3', text:'In the beginning was the Word, and the Word was with God, and the Word was God... All things were made by him...' },
  { ref:'John 3:16-18', text:'For God so loved the world, that he gave his only begotten Son... He that believeth on him is not condemned...' },
  { ref:'John 14:6', text:'Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.' },
  { ref:'Acts 4:12', text:'Neither is there salvation in any other: for there is none other name under heaven given among men, whereby we must be saved.' },
  { ref:'Acts 16:30-31', text:'Sirs, what must I do to be saved? And they said, Believe on the Lord Jesus Christ, and thou shalt be saved...' },
  { ref:'Romans 3:23', text:'For all have sinned, and come short of the glory of God;' },
  { ref:'Romans 5:8', text:'But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.' },
  { ref:'Romans 6:23', text:'For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.' },
  { ref:'Romans 10:9-13', text:'That if thou shalt confess with thy mouth the Lord Jesus... For whosoever shall call upon the name of the Lord shall be saved.' },
  { ref:'1 Corinthians 15:3-4', text:'Christ died for our sins according to the scriptures; And that he was buried, and that he rose again the third day...' },
  { ref:'2 Corinthians 6:14', text:'Be ye not unequally yoked together with unbelievers: for what fellowship hath righteousness with unrighteousness?' },
  { ref:'Galatians 1:8-9', text:'But though we, or an angel from heaven, preach any other gospel unto you... let him be accursed.' },
  { ref:'Ephesians 2:8-10', text:'For by grace are ye saved through faith; and that not of yourselves: it is the gift of God...' },
  { ref:'Ephesians 4:15', text:'But speaking the truth in love, may grow up into him in all things, which is the head, even Christ:' },
  { ref:'Colossians 4:6', text:'Let your speech be alway with grace, seasoned with salt...' },
  { ref:'2 Timothy 2:15', text:'Study to shew thyself approved unto God... rightly dividing the word of truth.' },
  { ref:'2 Timothy 3:16-17', text:'All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction...' },
  { ref:'Hebrews 4:12', text:'For the word of God is quick, and powerful, and sharper than any twoedged sword...' },
  { ref:'James 1:5', text:'If any of you lack wisdom, let him ask of God...' },
  { ref:'1 John 1:9', text:'If we confess our sins, he is faithful and just to forgive us our sins...' },
  { ref:'1 John 5:11-13', text:'And this is the record, that God hath given to us eternal life, and this life is in his Son...' },
  { ref:'Revelation 22:18-19', text:'If any man shall add unto these things... And if any man shall take away from the words...' }
];

function tokenize(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(w => w.length > 2); }
function searchBible(question, limit = 8) {
  const words = tokenize(question);
  const scored = VERSES.map(v => {
    const hay = (v.ref + ' ' + v.text).toLowerCase();
    let score = 0;
    for (const w of words) if (hay.includes(w)) score += 1;
    return { ...v, score };
  }).sort((a,b) => b.score - a.score);
  const found = scored.filter(v => v.score > 0).slice(0, limit);
  return found.length ? found : VERSES.slice(0, limit);
}
module.exports = { searchBible, VERSES };
