export type FriendData = {
  wish: string;
  images: string[];
  video?: string;
};
const BASE = import.meta.env.BASE_URL;

export const friends: Record<string, FriendData> = {
  nidhin: {
    wish: " dei paambu thalaya Nidhin 😎, may your 2026 be full of success, less stress, and have lot of fun with you girl friend and olunga enna edhachu trip ku kootitu poda! and congrats on planning for new bike... & modhala poi licence vanguada... 🤓",
    images: [`${BASE}friends/nidhin-cartoon.jpg`,`${BASE}friends/nidhin1.jpg`,`${BASE}friends/nidhin2.jpg`,
        `${BASE}friends/nidhin3.jpg`,`${BASE}friends/nidhin-snake.jpg`],
  },
  saran: {
    wish: "Mister klaus mickaelson engira saran prasath🧿 ungalauku puthandu vaalthukkal..😄 may your 2026 be full of success, less stress, and have lot of fun adhavadhu enna solla varen na kiruku thanama edhum pannama olunga iru indha varsham! may you fianlly get your dream car 😎contessa and really the tattoo idea🤔 is dumb",
    images: [`${BASE}friends/saran.jpg`,`${BASE}friends/saran-2.jpg`],
  },
  kalai: {
    wish: "Dei pallu pudingi 😂, this year may you clear the exam and secure that pg seat, nalla padi jollyah iru😅.. New year..., new beginnings, and endless possibilities. Make this one count.. Happy New Year da kaala(indha per unaku nalla iruku.. Muzhangume kaala....🔊)!",
    images: [`${BASE}friends/kalai.jpg`,`${BASE}friends/kalai-edit.jpg`,`${BASE}friends/teeth.jpg`],
     video:`${BASE}videos/kalai-video.mp4`,
  },
  nizam: {
    wish: "Dei bol, 😂 Happy New Year!.. ipo koracha thoppaye apdiye innum kammi panna try pannu..😅 olunga enna adutha trip kootitu poda adhan unaku indha yr reslution and may be kalayana soru podu 😂",
    images: [`${BASE}friends/nizam-1.jpg`,`${BASE}friends/nizam-edit.jpg`,`${BASE}friends/nizam-filter.jpg`],
    video:`${BASE}videos/nizam-vid.mp4`,
  },
  anjum: {
    wish: "Aaaya 😂,Dream bigger, worry less, and trust the journey.. sirichine iru with your rabbit teeth... apdiye ennai adutha trip kootitu pogavum.. may be kalayana soru podu 😂. Happy New Year!",
    images: [`${BASE}friends/anjum.jpg`,`${BASE}friends/anjum-2.png`,`${BASE}friends/anjum-edit.png`],
  },
  priya: {
    wish: "Oh henry.... oh henry... oh henry henry..... 😂,Happy New Year! May your days be brighter, your nights calmer, and your goals closer this year. 😅nalla iru jollyah iru  olunga kalayana soru podu 😂. Happy New Year da korange!",
    images: [`${BASE}friends/henry.jpg`,`${BASE}friends/henry-cartoon.jpg`],
  },
  dhanush: {
    wish: "Dei aadu😂, May this New Year bring you peace in your heart, clarity in your mind, and fire in your dreams. Happy New Year da og! apdiye un car a eduthu vandhana oru tripu poitu vandharalam🤣",
    images: [`${BASE}friends/dhanush.png`,`${BASE}friends/dhanush-fit.png`], 
  },
  fazil: {
    wish: "Dei zil zil 😂,New Year tip: If Plan A fails, remember there are 25 more letters happy New Year! ",
    images: [`${BASE}friends/fazil.jpg`,`${BASE}friends/fazil-2.jpg`,`${BASE}friends/fazil-3.jpg`],
  },
  aswathy: {
    wish: "Hi vella kosuve 😂.New Year’s resolution: survive the year and laugh a little more... maybe nee ketta mari permenant WFH optionaoda unaku vela kedaika valthukal and unga oor kerala lam engala tripuku kootitu poi suthi kaami 🤣 anyway Happy New Year!",
    images: [`${BASE}friends/aswathy.jpg`,`${BASE}friends/aswathy1.jpg`,`${BASE}friends/aswathy-edit.jpg`],
  },
  sathya: {
    wish: "Mr Sathya 😂,unna varshathuke 12 vatti dhanda pakren... payabulla aala kedaikiradhilla.. nalla iru happya iru mudinja indha varsham nee kalayana soru podu😁.. and edho Success slow-ah வந்தாலும் பரவாயில்லை, happiness daily-ah வரணும் Happy New Year!",  
    images: [`${BASE}friends/sathya-gibhli.png`,`${BASE}friends/sathya2.png`,`${BASE}friends/sathya3.png`,`${BASE}friends/Sathyaprakash.jpg`],
  },
  manjusree: {
    wish: "Hi manjamma 😂,nalla iruga.. happya iruga.. sirichitae irunga.. celebrity🤪 public account vahirundha mattum podhadhu regulara realsum podanum..😂🤣 here are some laugh worthy pis of you i can find... Happy New Year!",
    images: [`${BASE}friends/manjusree.jpg`,`${BASE}friends/manjusree-2.jpg`,`${BASE}friends/manjusree-3.jpg`],
  },
  
};

export const defaultWish: FriendData = {
  wish: "Hey you🧐!\n i dont know you? \nyet.. 🎉 Wishing you a year full of happiness and surprises!",
  images: [`${BASE}friends/sus.jpg`],
};
