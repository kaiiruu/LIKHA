const files = import.meta.glob('../assets/creatures/*.jpg', { eager: true, import: 'default' });
const slug = (n) => n.toLowerCase().replace(/ /g, '-');
const IMG = Object.fromEntries(Object.entries(files).map(([p, u]) => [p.split('/').pop().replace('.jpg', ''), u]));

const CAT={Creature:'Creatures',Shapeshifter:'Creatures',Giant:'Creatures','Water creature':'Creatures','Magic practitioner':'Creatures',Deity:'Deities',Spirit:'Spirits','Fire spirit':'Spirits',Ghost:'Spirits'};
const ISL={Luzon:'Luzon',Visayas:'Visayas',Mindanao:'Mindanao',Ilocos:'Luzon',Bataan:'Luzon',Philippines:'Archipelago'};

// Controlled archetypes: celestial, nature, aquatic, earth, shadow
const ARCH={
  'Bathala':'celestial','Santelmo':'celestial',
  'Maria Makiling':'nature','Diwata':'nature','Tikbalang':'nature','Batibat':'nature','Engkanto':'nature',
  'Bakunawa':'aquatic','Sirena':'aquatic','Siyokoy':'aquatic',
  'Kapre':'earth','Duwende':'earth','Nuno sa Punso':'earth','Bungisngis':'earth',
  'Aswang':'shadow','Manananggal':'shadow','Tiyanak':'shadow','Mangkukulam':'shadow',
  'Mambabarang':'shadow','Multo':'shadow','Wak-Wak':'shadow','Sigbin':'shadow'
};

const RAW=[
["Tikbalang","Forest trickster","Creature","Luzon","A horse-headed being said to wander the forests and mountains of the Philippines. In many Tagalog stories, the Tikbalang confuses travelers and leads them away from familiar paths.","Forests, mountains & misdirection","Agile,Elusive,Mischievous"],
["Bakunawa","The moon devourer","Creature","Visayas","A serpent or dragon in Visayan tellings that rises to threaten the moon. Its story is a traditional way of explaining eclipses.","The moon, the sea & eclipses","Vast,Hungry,Ancient"],
["Maria Makiling","Guardian of the mountain","Spirit","Luzon","A gentle guardian spirit tied to Mount Makiling in Laguna, often told as a beautiful maiden who protects the forest and rewards kindness.","Mount Makiling & its forests","Gentle,Watchful,Generous"],
["Manananggal","A shadow after sunset","Creature","Visayas","A creature in Visayan stories said to separate its upper body at night and take flight on bat-like wings, preying on the unwary.","Night, flight & fear","Winged,Nocturnal,Feared"],
["Bathala","Creator of the world","Deity","Luzon","The supreme creator deity in Tagalog belief, said to dwell in the heavens and watch over the world and its peoples.","The heavens & creation","Radiant,Supreme,Watchful"],
["Diwata","Spirits of the natural world","Spirit","Mindanao","Nature spirits found across many Philippine traditions, linked to forests, mountains and waters. Names and descriptions differ between communities.","Forests, rivers & mountains","Graceful,Protective,Unseen"],
["Aswang","Night shapeshifter","Shapeshifter","Visayas","A broad term for shapeshifting beings in Philippine folklore, especially in the Visayas. Accounts vary widely by region and storyteller.","Night, villages & shapeshifting","Cunning,Nocturnal,Varied"],
["Kapre","Keeper of the balete","Giant","Luzon","A very tall, dark giant said to rest in old balete and mango trees, often pictured smoking a large cigar.","Balete trees & the night","Towering,Quiet,Solitary"],
["Duwende","The hidden little folk","Spirit","Philippines","Small beings said to live in mounds, houses or trees. Tales describe them as helpful or mischievous, depending on how they are treated.","Mounds, homes & respect","Small,Hidden,Moody"],
["Engkanto","Beyond the visible world","Spirit","Philippines","A term for beautiful beings of the unseen world, said to live in nature and sometimes to charm humans who wander into their realm.","Nature & the unseen world","Alluring,Elusive,Otherworldly"],
["Tiyanak","A cry in the dark","Creature","Philippines","A creature said to imitate a baby’s cry to draw in passersby in the forest, often linked in stories to a lost child’s spirit.","Forests, night & lost children","Deceptive,Shrill,Eerie"],
["Nuno sa Punso","Elder of the mound","Spirit","Luzon","An elder spirit said to dwell in anthills and mounds. People traditionally say “tabi-tabi po” to ask permission when passing.","Mounds & respectful speech","Ancient,Wise,Easily offended"],
["Sirena","Song of the sea","Water creature","Philippines","A mermaid of Philippine tales, known for her song and her ties to the sea and its shores.","The sea & shorelines","Enchanting,Graceful,Haunting"],
["Siyokoy","Dweller of the deep","Water creature","Philippines","A scaly, merman-like being of the deep, described in folk tales as living in the sea and rivers.","Deep waters & sailors","Scaly,Elusive,Fierce"],
["Mangkukulam","Weaver of curses","Magic practitioner","Philippines","A practitioner of folk magic in the stories, said to cast curses or bring harm through charms and rituals.","Folk magic & curses","Secretive,Feared,Cunning"],
["Mambabarang","The insect sorcerer","Magic practitioner","Visayas","A sorcerer in Visayan lore said to use insects to cast a harmful spell on a chosen target.","Insects & folk sorcery","Patient,Feared,Secretive"],
["Santelmo","A wandering flame","Fire spirit","Philippines","A wandering ball of fire seen at night, said in stories to be a restless soul. The name echoes St. Elmo’s fire.","Night, fire & wandering souls","Glowing,Restless,Drifting"],
["Multo","An echo of the departed","Ghost","Philippines","A ghost, the lingering spirit of someone who has died, said to appear in homes and old places.","Old houses & remembrance","Pale,Lingering,Silent"],
["Wak-Wak","Wings over the village","Creature","Visayas","A bird-like creature in Visayan tales whose cry and wingbeats are said to warn of danger near a village.","Night skies & villages","Winged,Ominous,Swift"],
["Sigbin","A shadow at your heels","Creature","Visayas","A creature of Visayan tales said to stalk quietly with its head held low, moving at night close to the shadows.","Night & shadows","Stealthy,Silent,Shadowy"],
["Batibat","Spirit of the sleeping tree","Spirit","Ilocos","A tree spirit in Ilocano tales, blamed for nightmares and heavy sleep, said to settle upon those who rest nearby.","Trees, sleep & nightmares","Heavy,Haunting,Rooted"],
["Bungisngis","The laughing giant","Giant","Bataan","A one-eyed giant of Philippine folklore, best known for its constant laughter.","Laughter & giants","Jovial,Towering,Strange"]];

export const E=RAW.map((r,i)=>({
  i,
  id:'LK-'+String(i+1).padStart(3,'0'),
  name:r[0],
  tag:r[1],
  type:r[2],
  reg:r[3],
  desc:r[4],
  assoc:r[5],
  traits:r[6].split(','),
  cat:CAT[r[2]],
  isl:ISL[r[3]],
  archetype:ARCH[r[0]]||'nature',
  img:IMG[slug(r[0])]
}));

export const byName=n=>E.find(e=>e.name===n);
