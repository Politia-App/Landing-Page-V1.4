import { AgpeyaHour, BibleBook, SynaxariumReading } from "../types";

export const AGPEYA_HOURS: AgpeyaHour[] = [
  {
    id: "prime",
    name: "Prime",
    title: "1st Hour (6 AM)",
    description: "The Hour of the Morning",
    timeDesc: "Commemorating the Resurrection of our Lord Jesus Christ, and offering thanks for the start of a new day.",
    icon: "Sun",
    defaultHour: 6,
    psalms: [
      {
        number: 1,
        heading: "Blessed is the Man",
        text: "Blessed is the man who walks not in the counsel of the ungodly, nor stands in the path of sinners, nor sits in the seat of the scornful; but his delight is in the law of the Lord, and in His law he meditates day and night."
      },
      {
        number: 23,
        heading: "The Lord is My Shepherd",
        text: "The Lord is my shepherd; I shall not want. He makes me to lie down in green pastures; He leads me beside the still waters. He restores my soul; He leads me in the paths of righteousness for His name's sake."
      }
    ],
    gospel: {
      reference: "John 1:1-17",
      text: "In the beginning was the Word, and the Word was with God, and the Word was with God. The same was in the beginning with God. All things were made by Him; and without Him was not any thing made that was made. In Him was life; and the life was the light of men."
    },
    litanies: [
      {
        heading: "First Litany",
        text: "O True Light, that enlightens every man that comes into the world. You came into the world through Your love for mankind, and all creation rejoiced at Your coming. You saved our father Adam from the curse, and delivered our mother Eve from the pangs of death."
      },
      {
        heading: "Second Litany",
        text: "As the morning draws near, O Christ our God, the True Light, let the intellectual senses of light shine within us. Do not let the darkness of passions cover us, so that we may praise You intellectually with David saying, 'My eyes went before the morning watch, that I might meditate on Your words.'"
      }
    ]
  },
  {
    id: "terce",
    name: "Terce",
    title: "3rd Hour (9 AM)",
    description: "The Hour of the Third Hour",
    timeDesc: "Commemorating the ascension of our Lord Jesus Christ to heaven, and the descent of the Holy Spirit upon the disciples.",
    icon: "SunDim",
    defaultHour: 9,
    psalms: [
      {
        number: 20,
        heading: "May the Lord Answer You",
        text: "May the Lord answer you in the day of trouble; may the name of the God of Jacob defend you; may He send you help from the sanctuary, and strengthen you out of Zion; may He remember all your offerings, and accept your burnt sacrifice."
      },
      {
        number: 25,
        heading: "To You, O Lord, I Lift Up My Soul",
        text: "To You, O Lord, I lift up my soul. O my God, I trust in You; let me not be ashamed; let not my enemies triumph over me. Indeed, let no one who waits on You be ashamed; let those be ashamed who deal treacherously without cause."
      }
    ],
    gospel: {
      reference: "John 14:26-15:1",
      text: "But the Comforter, which is the Holy Ghost, whom the Father will send in my name, he shall teach you all things, and bring all things to your remembrance, whatsoever I have said unto you. Peace I leave with you, my peace I give unto you."
    },
    litanies: [
      {
        heading: "First Litany",
        text: "Your Holy Spirit, O Lord, Whom You sent down upon Your holy disciples in the third hour, do not take away from us, O Good One, but renew Him within us. Create in me a clean heart, O God, and renew a steadfast spirit within me."
      },
      {
        heading: "Second Litany",
        text: "O Mother of God, you are the true vine who bore the Cluster of Life. We ask you, O full of grace, together with the Apostles, for the salvation of our souls. Blessed be the Lord our God, blessed be He day by day, Who prepares our salvation, the God of our salvation."
      }
    ]
  },
  {
    id: "sext",
    name: "Sext",
    title: "6th Hour (12 PM)",
    description: "The Hour of the Sixth Hour",
    timeDesc: "Commemorating the Crucifixion of our Lord Jesus Christ on the Wood of the Cross.",
    icon: "SunBright",
    defaultHour: 12,
    psalms: [
      {
        number: 54,
        heading: "Save Me, O God",
        text: "Save me, O God, by Your name, and vindicate me by Your strength. Hear my prayer, O God; give ear to the words of my mouth. For strangers have risen up against me, and oppressors have sought after my soul; they have not set God before them."
      },
      {
        number: 91,
        heading: "He Who Dwells in the Secret Place",
        text: "He who dwells in the secret place of the Most High shall abide under the shadow of the Almighty. I will say of the Lord, 'He is my refuge and my fortress; my God, in Him I will trust.' Surely He shall deliver you from the snare of the fowler."
      }
    ],
    gospel: {
      reference: "Matthew 5:1-12",
      text: "And seeing the multitudes, he went up into a mountain: and when he was set, his disciples came unto him: and he opened his mouth, and taught them, saying, Blessed are the poor in spirit: for theirs is the kingdom of heaven."
    },
    litanies: [
      {
        heading: "First Litany",
        text: "O You, Who on the sixth day and in the sixth hour, was nailed to the cross because of the sin which our father Adam dared commit in Paradise, tear asunder the handwriting of our sins, O Christ our God, and save us."
      },
      {
        heading: "Second Litany",
        text: "Because of our many sins we have no boldness, but we supplicate you, O Virgin Mother of God, to intercede with Him Whom you bore, for your intercession is powerful and acceptable before our Savior. Do not reject the prayers of sinners, O all-pure one."
      }
    ]
  },
  {
    id: "none",
    name: "None",
    title: "9th Hour (3 PM)",
    description: "The Hour of the Ninth Hour",
    timeDesc: "Commemorating the life-giving death of our Lord Jesus Christ on the Cross, and His acceptance of the thief's repentance.",
    icon: "Clock",
    defaultHour: 15,
    psalms: [
      {
        number: 86,
        heading: "Bow Down Your Ear",
        text: "Bow down Your ear, O Lord, hear me; for I am poor and needy. Preserve my life, for I am holy; You are my God; save Your servant who trusts in You! Be merciful to me, O Lord, for I cry to You all day long."
      },
      {
        number: 116,
        heading: "I Love the Lord",
        text: "I love the Lord, because He has heard my voice and my supplications. Because He has inclined His ear to me, therefore I will call upon Him as long as I live. The pains of death surrounded me, and the pangs of Sheol laid hold of me."
      }
    ],
    gospel: {
      reference: "Luke 9:10-17",
      text: "And the apostles, when they were returned, told him all that they had done. And he took them, and went aside privately into a desert place belonging to the city called Bethsaida. And the people, when they knew it, followed him."
    },
    litanies: [
      {
        heading: "First Litany",
        text: "O You, Who tasted death in the flesh at the ninth hour for our sake, we sinners, deaden our carnal passions, O Christ our God, and save us. Let my cry come before You, O Lord; give me understanding according to Your word."
      },
      {
        heading: "Second Litany",
        text: "When the thief saw the Author of Life hanging on the Cross, he said: 'If it were not God Who is crucified here with us, the sun would not have hidden its light, nor would the earth have shaken. Remember me, O Lord, when You come into Your kingdom.'"
      }
    ]
  },
  {
    id: "vespers",
    name: "Vespers",
    title: "11th Hour (5 PM)",
    description: "The Hour of the Sunset",
    timeDesc: "Commemorating the taking down of our Lord Jesus Christ's body from the Cross, wrapping it in fine linen, and anointing it with sweet spices.",
    icon: "Moon",
    defaultHour: 17,
    psalms: [
      {
        number: 117,
        heading: "Praise the Lord, All Nations",
        text: "Praise the Lord, all you Gentiles! Laud Him, all you peoples! For His merciful kindness is great toward us, and the truth of the Lord endures forever. Praise the Lord!"
      },
      {
        number: 120,
        heading: "I Will Lift Up My Eyes to the Hills",
        text: "I will lift up my eyes to the hills—from whence comes my help? My help comes from the Lord, Who made heaven and earth. He will not allow your foot to be moved; He who keeps you will not slumber."
      }
    ],
    gospel: {
      reference: "Luke 4:38-41",
      text: "And he arose out of the synagogue, and entered into Simon's house. And Simon's wife's mother was taken with a great fever; and they besought him for her. And he stood over her, and rebuked the fever; and it left her."
    },
    litanies: [
      {
        heading: "First Litany",
        text: "If the righteous is scarcely saved, where shall I, the sinner, appear? The burden of the day and the heat I have not borne because of my weakness, but count me with those of the eleventh hour, O merciful Savior, and save me."
      },
      {
        heading: "Second Litany",
        text: "Turn away Your face from my sins, and blot out all my iniquities. For I acknowledge my transgressions, and my sin is always before me. Create in me a clean heart, O God, and renew a steadfast spirit within me."
      }
    ]
  }
];

export const SACRED_BOOKS: BibleBook[] = [
  {
    id: "genesis",
    name: "Genesis",
    chapters: [
      {
        chapterNum: 1,
        verses: [
          {
            verseNum: 1,
            septuagint: "Ἐν ἀρχῇ ἐποίησεν ὁ Θεὸς τὸν οὐρανὸν καὶ τὴν γῆν.",
            masoretic: "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ׃",
            english: "In the beginning God created the heaven and the earth.",
            commentaryAuthor: "St. John Chrysostom",
            commentaryText: "Let us observe the profound wisdom in starting with the creation of the heavens and earth. It is not merely a physical ordering, but a spiritual temple constructed for humanity to behold the invisible majesty of the Creator."
          },
          {
            verseNum: 2,
            septuagint: "ἡ δὲ γῆ ἦν ἀόρατος καὶ ἀκατασκεύαστος, καὶ σκότος ἐπάνω τῆς ἀβύσσου, καὶ πνεῦμα Θεοῦ ἐπεφέρετο ἐπάνω τοῦ ὕδατος.",
            masoretic: "וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם׃",
            english: "And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.",
            commentaryAuthor: "St. Augustine",
            commentaryText: "The 'Spirit of God hovering over the waters' represents the divine will brooding over the primeval, unformed spiritual and physical matter, preparing it to receive form, order, and life through the subsequent Word."
          },
          {
            verseNum: 3,
            septuagint: "καὶ εἶπεν ὁ Θεός· γενηθήτω φῶς· καὶ ἐγένετο φῶς.",
            masoretic: "וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי־אוֹר׃",
            english: "And God said, Let there be light: and there was light.",
            commentaryAuthor: "St. Basil the Great",
            commentaryText: "The divine command is not a physical sound, but the actualization of the eternal Word's energy. This first light was not the sun, but an uncreated quality that dispelled the primeval darkness, illuminating the pre-material state."
          },
          {
            verseNum: 4,
            septuagint: "καὶ εἶδεν ὁ Θεὸς τὸ φῶς ὅτι καλόν· καὶ διεχώρισεν ὁ Θεὸς ἀνὰ μέσον τοῦ φωτὸς καὶ ἀνὰ μέσον τοῦ σκότους.",
            masoretic: "וַיַּרְא אֱלֹהִים אֶת־הָאוֹר כִּי־טוֹב וַיַּבְדֵּל אֱלֹהִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ׃",
            english: "And God saw the light, that it was good: and God divided the light from the darkness.",
            commentaryAuthor: "St. Ambrose of Milan",
            commentaryText: "To see that it was good is the Creator's eternal seal of beauty. By separating light and darkness, the boundary of spiritual illumination is drawn, signifying the call of humanity out of ignorance into truth."
          },
          {
            verseNum: 5,
            septuagint: "καὶ ἐκάλεσεν ὁ Θεὸς τὸ φῶς ἡμέραν καὶ τὸ σκότος ἐκάλεσε νύκτα. καὶ ἐγένετο ἑσπέρα καὶ ἐγένετο πρωΐ, ἡμέρα μία.",
            masoretic: "וַיִּקְרָא אֱלֹהִים ׀ לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד׃",
            english: "And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.",
            commentaryAuthor: "St. John Damascus",
            commentaryText: "The evening and morning form one single cycle, representing the completeness of the temporal age. Here time itself begins its majestic march towards the eternal, eighth day of resurrection."
          }
        ]
      }
    ]
  },
  {
    id: "psalms",
    name: "Psalms",
    chapters: [
      {
        chapterNum: 23,
        verses: [
          {
            verseNum: 1,
            septuagint: "Κύριος ποιμαίνει με καὶ οὐδέν με ὑστερήσει.",
            masoretic: "מִזְמוֹר לְדָוִד יְהוָה רֹעִי לֹא אֶחְסָר׃",
            english: "The Lord is my shepherd; I shall not want.",
            commentaryAuthor: "St. Athanasius",
            commentaryText: "To declare the Lord as Shepherd is to claim the total dependence of the sheep on the divine pastor. This shepherd protects against the wolf of pride and the lions of bodily passion, keeping the soul in pure pastures."
          },
          {
            verseNum: 2,
            septuagint: "εἰς τόπον χλόης, ἐκεῖ με κατεσκήνωσεν, ἐπὶ ὕδατος ἀναπαύσεως ἐξέθρεψέ με.",
            masoretic: "בִּנְאוֹת דֶּשֶׁא יַרְבִּיצֵנִי עַל־מֵי מְנוּחֹת יְנַהֲלֵנִי׃",
            english: "He maketh me to lie down in green pastures: he leadeth me beside the still waters.",
            commentaryAuthor: "St. Gregory of Nyssa",
            commentaryText: "The 'green pastures' represent the Holy Scriptures, ever fresh and nutrient. The 'still waters' are the baptismal waters of illumination and spiritual refreshment that heal the burning thirst of sin."
          },
          {
            verseNum: 3,
            septuagint: "τὴν ψυχήν μου ἐπέστρεψεν. ὡδήγησέ με ἐπὶ τρίβους δικαιοσύνης ἕνεκεν τοῦ ὀνόματος αὐτοῦ.",
            masoretic: "נַפְשִׁי יְשׁוֹבֵב יַנְחֵנִי בְמַעְגְּלֵי־צֶדֶק לְמַעַן שְׁמוֹ׃",
            english: "He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake.",
            commentaryAuthor: "St. Hilary of Poitiers",
            commentaryText: "Our souls are restored when we are turned from the circular path of earthly vanity towards the straight narrow way of divine justice, reflecting the light of His name."
          },
          {
            verseNum: 4,
            septuagint: "ἐὰν γὰρ καὶ πορευθῶ ἐν μέσῳ σκιᾶς θανάτου, οὐ φοβηθήσομαι κακά, ὅτι σὺ μετ᾿ ἐμοῦ εἶ·",
            masoretic: "גַּם כִּי־אֵלֵךְ בְּגֵיא צַלְמָוֶת לֹא־אִירָא רָע כִּי־אַתָּה עִמָּדִי שִׁבְטְךָ וּמִשְׁעַנְתֶּךָ הֵמָּה יְנַחֲמֻנִי׃",
            english: "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
            commentaryAuthor: "St. Cyril of Jerusalem",
            commentaryText: "The shadow of death is this earthly pilgrimage, filled with temptations. Yet Christ's rod (His cross and authority) and staff (His protection and grace) are our ultimate shield, rendering evil completely powerless."
          }
        ]
      }
    ]
  },
  {
    id: "john",
    name: "Gospel of John",
    chapters: [
      {
        chapterNum: 1,
        verses: [
          {
            verseNum: 1,
            septuagint: "Ἐν ἀρχῇ ἦν ὁ Λόγος, καὶ ὁ Λόγος ἦν πρὸς τὸν Θεόν, καὶ Θεὸς ἦν ὁ Λόγος.",
            masoretic: "בְּרֵאשִׁית הָיָה הַדָּבָר וְהַדָּבָר הָיָה אֵת הָאֱלֹהִים וֵאלֹהִים הָיָה הַדָּבָר׃",
            english: "In the beginning was the Word, and the Word was with God, and the Word was God.",
            commentaryAuthor: "St. John Chrysostom",
            commentaryText: "Behold how John ascends beyond all material concepts! He does not start with physical birth, but with eternal, uncreated existence. The Word was not 'made' in the beginning, He already 'was' in co-eternal majesty with the Father."
          },
          {
            verseNum: 2,
            septuagint: "οὗτος ἦν ἐν ἀρχῇ πρὸς τὸν Θεόν.",
            masoretic: "הוּא הָיָה בְרֵאשִׁית אֵת הַ can הַאֱלֹהִים׃",
            english: "The same was in the beginning with God.",
            commentaryAuthor: "St. Cyril of Alexandria",
            commentaryText: "By repeating this, the Evangelist seals the truth of the Word's distinct hypostasis (personhood) yet complete essence unity with the Father, guarding against any Sabellian confusion of persons."
          },
          {
            verseNum: 3,
            septuagint: "πάντα δι᾿ αὐτοῦ ἐγένετο, καὶ χωρὶς αὐτοῦ ἐγένετο οὐδὲ ἕν, ὃ γέγονεν.",
            masoretic: "הַכֹּל נִהְיָה עַל־יָדוֹ וּמִבִּלְעָדָיו לֹא נִהְיָה כָּל־אֲשֶׁר נִהְיָה׃",
            english: "All things were made by him; and without him was not any thing made that was made.",
            commentaryAuthor: "St. Augustine",
            commentaryText: "All creation bears the imprint of the divine intellect, the Word. Because everything was spoken through Him, nothing in the natural order is inherently corrupt; rather, everything points back to its eternal Source."
          }
        ]
      }
    ]
  }
];

export const SYNAXARIUM_READINGS: SynaxariumReading[] = [
  {
    id: "cyril_alexandria",
    date: "June 29 (15 Abib)",
    saint: "St. Cyril of Alexandria",
    title: "Commemoration of the Departure of St. Cyril of Alexandria",
    narrative: "St. Cyril of Alexandria, the 24th Pope of Alexandria and 'Pillar of the Faith' (Kamal al-Din), departed in peace after a life spent defending the orthodox Christological terminology of the union of the divine and human natures in Christ at the Ecumenical Council of Ephesus (431 AD). His writings remain the ultimate synthesis of early Christian theology regarding the single incarnate nature of God the Word."
  },
  {
    id: "athanasius_apostolic",
    date: "May 15 (7 Bashans)",
    saint: "St. Athanasius the Apostolic",
    title: "Commemoration of the Exile and Triumphs of St. Athanasius",
    narrative: "St. Athanasius, the 20th Pope of Alexandria, stood 'Contra Mundum' (Against the World) to champion the homoousion (co-essentiality) of the Son with the Father during the height of the Arian controversy. Banished five times by various Roman emperors, his theological fortress 'On the Incarnation' turned the tide of Christian history."
  },
  {
    id: "anthony_great",
    date: "January 30 (22 Tobi)",
    saint: "St. Anthony the Great",
    title: "Departure of the Father of All Monks, Abba Antony",
    narrative: "St. Anthony of Egypt retreated deep into the Eastern desert, establishing the monastic pattern of silence, ascetic warfare, and continuous liturgical worship. His famous life, penned by St. Athanasius, became a bestseller of the ancient world, drawing thousands of souls into the deep peace of desert prayer."
  }
];
