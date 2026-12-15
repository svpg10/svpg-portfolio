// The fun side's content. Edit freely: `yt` is the YouTube id of the trailer; its picture is the title card.
export type Show = { title: string; yt: string; tag?: string };
export type Shelf = { group: string; list: Show[] };

// the first title of the first shelf is what the TV shows when the folder opens
export const movies: Shelf[] = [
  { group: 'Telugu cinema', list: [
    { title: 'Dookudu', yt: 'DF8fvCqJF8I' }, { title: 'Mayabazar', yt: 'Iykn-O1kVsw' }, { title: 'Gundamma Katha', yt: 'SCZwCsyw4pQ' } ] },
  { group: 'Crime, thriller & psychological', list: [
    { title: 'Gone Girl', yt: '2-_-1nJf8Vg' }, { title: 'Prisoners', yt: '2SupordEUpw' }, { title: 'Memento', yt: 'xpmSH3nx6Sw' },
    { title: 'The Dark Knight', yt: 'TQfATDZY5Y4' }, { title: 'Se7en', yt: 'KPOuJGkpblk' }, { title: 'The Departed', yt: 'r-MiSNsCdQ4' }, { title: 'Goodfellas', yt: 'xWMxvFvhAB8' } ] },
  { group: 'Drama, romance & coming-of-age', list: [
    { title: '500 Days of Summer', yt: 'PsD0NpFSADM' }, { title: 'Good Will Hunting', yt: 'ReIJ1lbL-Q8' },
    { title: 'Before Sunrise', yt: 'jGvcbSabADM', tag: 'Before Trilogy' }, { title: 'Before Sunset', yt: 'jx0UWbMMZOQ', tag: 'Before Trilogy' }, { title: 'Before Midnight', yt: 'NRVLVPWzeek', tag: 'Before Trilogy' },
    { title: 'How to Lose a Guy in 10 Days', yt: 'SWGQFvElSJA' }, { title: "Schindler's List", yt: 'mxphAlJID9U' }, { title: 'The Shawshank Redemption', yt: 'PLl99DlL6b4' } ] },
  { group: 'Science fiction, action & comedy', list: [
    { title: 'Interstellar', yt: 'zSWdZVtXT7E' }, { title: 'Men in Black', yt: 'UxUTTrU6PA4' }, { title: 'Coming to America', yt: 'ZDme5Y5E-bI' },
    { title: 'Dune: Part Two', yt: 'Way9Dexny3w' }, { title: 'Avengers: Infinity War', yt: '6ZfuNTqbHE8' } ] },
  { group: 'Tamil cinema', list: [{ title: 'Baththa', yt: 'CFroXKVQtuw' }, { title: 'Iruvar', yt: 'A7TnX7jUPUQ' }] },
];

export const sitcoms: Shelf[] = [
  { group: 'The favourite', list: [{ title: 'The Big Bang Theory', yt: 'mQLV9qjnK60', tag: 'favourite' }] },
  { group: 'Also on the list', list: [
    { title: 'Young Sheldon', yt: 'u99tMSwGvYM' }, { title: 'The Office', yt: 'MIEVoulYZM0' }, { title: 'Friends', yt: 'H29XSxoKp80' },
    { title: 'Family Guy', yt: '_31xfXPP2Dg' }, { title: 'How I Met Your Mother', yt: 'AybL448vWzM' }, { title: 'Two and a Half Men', yt: 'tCVA4AvW13g' },
    { title: 'Modern Family', yt: 'jeX4SfsC9ws' }, { title: 'Malcolm in the Middle', yt: 'o6gPg-P5FPg' } ] },
];

// the playlist, in order
export const songs = [
  { title: "Arjun and Nani’s Theme", yt: '-uqTc8DHAbs', by: "Release - Topic", len: '2:19' },
  { title: "Adiantogani Unnapatu Ga", yt: 'U7uYYwHOcmA', by: "Zee Music South", len: '4:08' },
  { title: "My Changes", yt: 'syFZfO_wfMQ', by: "One Direction", len: '4:01' },
  { title: "Beautiful Things in the Star", yt: 'Oa_RSwwpPaA', by: "Benson Boone", len: '3:13' },
  { title: "Until I Found You", yt: 'GxldQ9eX2wo', by: "Stephen Sanchez", len: '2:56' },
  { title: "Die with a Smile", yt: 'kPa7bsKwL-c', by: "Lady Gaga", len: '4:13' },
  { title: "I Wanna Be Yours", yt: 'nyuo9-OjNNg', by: "Official Arctic Monkeys", len: '3:04' },
  { title: "Blue", yt: 'IpFX2vq8HKw', by: "yung kai", len: '3:42' },
  { title: "Let Her Go", yt: 'RBumgq5yVrA', by: "Passenger", len: '4:15' },
  { title: "Guruvaram March Bucketi", yt: 'iAgl7tajdoM', by: "Aditya Music", len: '4:25' },
  { title: "Sadasya Sanyasi", yt: '8LXvQBACCCE', by: "SonyMusicSouthVEVO", len: '3:23' },
  { title: "Golden Hour", yt: 'PEM0Vs8jf1w', by: "JVKE", len: '3:52' },
  { title: "Pure Blood", yt: '4Bsc2uI_LsM', by: "Think Music India", len: '4:29' },
  { title: "Unplugged", yt: 'AnstAd2bUh8', by: "Mythri Movie Makers", len: '1:18' },
  { title: "Butta Bomma", yt: 'rOirJKJoE0o', by: "Aditya Music", len: '3:34' },
  { title: "Samajavaragamana", yt: 'tflQ33g6I8I', by: "Aditya Music PLAYBACK", len: '3:49' },
  { title: "Konjam Konjam", yt: 'vWMSrawbr9s', by: "Saregama Tamil", len: '4:19' },
  { title: "Cheppave Chirugali", yt: 'wdTGnI4JtTI', by: "Aditya Music", len: '5:49' },
  { title: "Seethamma Vakitlo Sirimalle Chettu", yt: 'SrLdOjUk6CU', by: "Aditya Music PLAYBACK", len: '4:02' },
  { title: "Aaraduguluntada", yt: 'CrB4dw-hCJ0', by: "Aditya Music", len: '2:52' },
  { title: "Inka Cheppale", yt: '5J-8vmMVKjs', by: "Aditya Movies", len: '4:01' },
  { title: "Yemi Cheddam", yt: 'AUjM4rz3yjw', by: "Aditya Movies", len: '4:31' },
  { title: "Mari Antaga", yt: 'ZwGPx75hVLk', by: "Aditya Music", len: '4:02' },
  { title: "Meghallo", yt: 'YjaHGOWSCeE', by: "Aditya Music", len: '4:10' },
  { title: "Jamu Rathiri", yt: 'Gw_yYjTt8R8', by: "Lahari Music", len: '5:01' },
  { title: "Undiporaadhey", yt: 'jlmyZ_x5vjc', by: "Aditya Music", len: '3:28' },
  { title: "Hoyna Hoyna", yt: '91EzD9VgwGk', by: "SonyMusicSouthVEVO", len: '5:31' },
  { title: "Vellipomaakey", yt: '-GydnFPTgus', by: "Aditya Music", len: '5:20' },
  { title: "Dilruba Dilsheen", yt: 'b9VKojI3vfo', by: "RITO RIBA and Play DMF", len: '2:49' },
  { title: "Hum Tere Pyar Mein", yt: '1n13FVRtVxs', by: "Old Hindi Songs", len: '4:52' },
  { title: "Phir Se", yt: 'r8O3URprq1M', by: "T-Series and 2 more", len: '3:48' },
  { title: "Poovai Poovai", yt: 'eEvRVxAmerU', by: "Aditya Music", len: '4:33' },
  { title: "Magale", yt: 'fLnMzPk_p_M', by: "Think Music India", len: '4:43' },
  { title: "Judas Kiss", yt: 'QRk2nvbEyew', by: "Sai Abhyankkar", len: '1:21' },
  { title: "Aaya Sher", yt: 'IMQiJbMkwE4', by: "Saregama Telugu", len: '4:40' },
  { title: "Aa Seetadevi Navvula", yt: 'FFm8oxFq46Q', by: "Saregama Telugu", len: '2:51' },
  { title: "Chitti", yt: 'uvCbZxYdLuU', by: "Lahari Music", len: '3:01' },
  { title: "Urike Urike", yt: 'A3Im3P0--aE', by: "Saregama Telugu", len: '3:52' },
  { title: "Oh Sita Hey Rama", yt: 'hYFzyK9ExuM', by: "Sony Music South", len: '3:46' },
  { title: "Aakasham Enatido", yt: 'OBFvB7pZjYY', by: "Aditya Music", len: '4:18' },
  { title: "Sada Nannu", yt: 'tavjaaE_tk0', by: "Aditya Music", len: '5:09' },
  { title: "Taralirada", yt: 'i9tc-ElP5EU', by: "Aditya Music", len: '4:53' },
  { title: "Kammani Ee Prema Lekha", yt: '_9xsWoHRbP0', by: "Aditya Music PLAYBACK", len: '6:02' },
  { title: "Nailu Nadi", yt: 'Zm1qLE8cjgs', by: "Aditya Music", len: '4:46' },
  { title: "Inthandham", yt: 'dOKQeqGNJwY', by: "Sony Music South", len: '4:02' },
  { title: "Amma Ani Kothaga", yt: '_7YQFAkHD6Y', by: "Aditya Music", len: '4:34' },
  { title: "Em Sandeham Ledu", yt: '21KgFgmNbUo', by: "Vel Records", len: '3:53' },
  { title: "Neeli Meghalalo", yt: 'GTCwRMuIjzA', by: "Aditya Music", len: '5:14' },
  { title: "Andala O Chilaka", yt: 'gA3FcyBUYe8', by: "Rose Telugu Movies", len: '4:02' },
  { title: "Jabili Kosam", yt: 'zxRilmBZ7FU', by: "Shalimar Telugu & Hindi Movie", len: '4:59' },
  { title: "Nigama Nigamantha", yt: 'ajOvVZCOtg8', by: "T-Series Bhakti Sagar Telugu", len: '3:54' },
  { title: "O Cheliya", yt: 'U5vz9LXiER0', by: "Aditya Music", len: '4:51' },
  { title: "Those Eyes", yt: 'GDND88fqt1o', by: "New West", len: '3:42' },
  { title: "The Night We Met", yt: 'KtlgYxa6BMU', by: "Lord Huron", len: '3:29' },
  { title: "Heather", yt: 'GPUg7n8-M6o', by: "Conan Gray", len: '3:19' },
  { title: "Line Without a Hook", yt: '8JW6qzPCkE8', by: "Ricky Montgomery", len: '4:10' },
  { title: "Somewhere Only We Know", yt: 'Oextk-If8HQ', by: "Keane", len: '3:57' },
  { title: "Apocalypse", yt: 'sElE_BfQ67s', by: "Cigarettes After Sex", len: '4:51' },
  { title: "Yellow", yt: 'yKNxeF4KMsY', by: "Coldplay", len: '4:33' },
  { title: "Sweet", yt: 'pZ31pyTZdh0', by: "Cigarettes After Sex", len: '4:52' },
  { title: "Atlantis", yt: 'gVAy3IZiL0s', by: "SeafretOfficial", len: '4:19' },
  { title: "Vaana Chinukulu", yt: 'M_h--lmKYE4', by: "Aditya Music", len: '3:33' },
  { title: "Alaakaa Loova", yt: 'srSGDJOz4BM', by: "Divo Music and 2 more", len: '4:13' },
];

export const photos: string[] = []; // e.g. ['/photos/one.jpg']; the camera shows them with the CCD look
