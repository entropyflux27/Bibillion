/* Expand the bank by adding objects to this array.
   Each answer has a canonical display name, a fixed rarity score (1–99),
   and optional aliases. Keep IDs unique and scores numeric. */
const questions = [
  {
    "id": "minor-prophets",
    "category": "OLD TESTAMENT",
    "prompt": "Name one of the 12 Minor Prophets.",
    "answers": [
      {
        "answer": "Hosea",
        "score": 22
      },
      {
        "answer": "Joel",
        "score": 31
      },
      {
        "answer": "Amos",
        "score": 18
      },
      {
        "answer": "Obadiah",
        "score": 94
      },
      {
        "answer": "Jonah",
        "score": 3
      },
      {
        "answer": "Micah",
        "score": 12
      },
      {
        "answer": "Nahum",
        "score": 68
      },
      {
        "answer": "Habakkuk",
        "score": 83
      },
      {
        "answer": "Zephaniah",
        "score": 76
      },
      {
        "answer": "Haggai",
        "score": 61
      },
      {
        "answer": "Zechariah",
        "score": 8
      },
      {
        "answer": "Malachi",
        "score": 5
      }
    ]
  },
  {
    "id": "judges",
    "category": "OLD TESTAMENT",
    "prompt": "Name a judge of Israel.",
    "answers": [
      {
        "answer": "Othniel",
        "score": 62
      },
      {
        "answer": "Ehud",
        "score": 34
      },
      {
        "answer": "Shamgar",
        "score": 91
      },
      {
        "answer": "Deborah",
        "score": 7
      },
      {
        "answer": "Gideon",
        "score": 3
      },
      {
        "answer": "Tola",
        "score": 82
      },
      {
        "answer": "Jair",
        "score": 73
      },
      {
        "answer": "Jephthah",
        "score": 28
      },
      {
        "answer": "Ibzan",
        "score": 89
      },
      {
        "answer": "Elon",
        "score": 85
      },
      {
        "answer": "Abdon",
        "score": 93
      },
      {
        "answer": "Samson",
        "score": 2
      },
      {
        "answer": "Eli",
        "score": 9
      },
      {
        "answer": "Samuel",
        "score": 4
      }
    ]
  },
  {
    "id": "nt-books",
    "category": "NEW TESTAMENT",
    "prompt": "Name a book of the New Testament.",
    "answers": [
      {
        "answer": "Matthew",
        "score": 2
      },
      {
        "answer": "Mark",
        "score": 1
      },
      {
        "answer": "Luke",
        "score": 1
      },
      {
        "answer": "John",
        "score": 1
      },
      {
        "answer": "Acts",
        "score": 2
      },
      {
        "answer": "Romans",
        "score": 8
      },
      {
        "answer": "1 Corinthians",
        "score": 18
      },
      {
        "answer": "2 Corinthians",
        "score": 22
      },
      {
        "answer": "Galatians",
        "score": 12
      },
      {
        "answer": "Ephesians",
        "score": 7
      },
      {
        "answer": "Philippians",
        "score": 11
      },
      {
        "answer": "Colossians",
        "score": 20
      },
      {
        "answer": "1 Thessalonians",
        "score": 27
      },
      {
        "answer": "2 Thessalonians",
        "score": 31
      },
      {
        "answer": "1 Timothy",
        "score": 15
      },
      {
        "answer": "2 Timothy",
        "score": 19
      },
      {
        "answer": "Titus",
        "score": 9
      },
      {
        "answer": "Philemon",
        "score": 52
      },
      {
        "answer": "Hebrews",
        "score": 6
      },
      {
        "answer": "James",
        "score": 4
      },
      {
        "answer": "1 Peter",
        "score": 5
      },
      {
        "answer": "2 Peter",
        "score": 24
      },
      {
        "answer": "1 John",
        "score": 3
      },
      {
        "answer": "2 John",
        "score": 48
      },
      {
        "answer": "3 John",
        "score": 51
      },
      {
        "answer": "Jude",
        "score": 10
      },
      {
        "answer": "Revelation",
        "score": 3
      }
    ]
  },
  {
    "id": "jacob-sons",
    "category": "OLD TESTAMENT",
    "prompt": "Name one of Jacob's 12 sons.",
    "answers": [
      {
        "answer": "Reuben",
        "score": 15
      },
      {
        "answer": "Simeon",
        "score": 37
      },
      {
        "answer": "Levi",
        "score": 12
      },
      {
        "answer": "Judah",
        "score": 2
      },
      {
        "answer": "Dan",
        "score": 24
      },
      {
        "answer": "Naphtali",
        "score": 61
      },
      {
        "answer": "Gad",
        "score": 33
      },
      {
        "answer": "Asher",
        "score": 18
      },
      {
        "answer": "Issachar",
        "score": 72
      },
      {
        "answer": "Zebulun",
        "score": 92
      },
      {
        "answer": "Joseph",
        "score": 1
      },
      {
        "answer": "Benjamin",
        "score": 6
      }
    ]
  },
  {
    "id": "plagues",
    "category": "OLD TESTAMENT",
    "prompt": "Name one of the ten plagues of Egypt.",
    "answers": [
      {
        "answer": "Water turned to blood",
        "score": 4,
        "aliases": [
          "Blood"
        ]
      },
      {
        "answer": "Frogs",
        "score": 2
      },
      {
        "answer": "Gnats",
        "score": 31,
        "aliases": [
          "Lice"
        ]
      },
      {
        "answer": "Flies",
        "score": 9
      },
      {
        "answer": "Death of livestock",
        "score": 28
      },
      {
        "answer": "Boils",
        "score": 8
      },
      {
        "answer": "Hail",
        "score": 3
      },
      {
        "answer": "Locusts",
        "score": 5
      },
      {
        "answer": "Darkness",
        "score": 2
      },
      {
        "answer": "Death of the firstborn",
        "score": 7
      }
    ]
  },
  {
    "id": "armor",
    "category": "NEW TESTAMENT",
    "prompt": "Name a piece of the Armor of God.",
    "answers": [
      {
        "answer": "Belt of truth",
        "score": 8
      },
      {
        "answer": "Breastplate of righteousness",
        "score": 18
      },
      {
        "answer": "Shoes of the gospel of peace",
        "score": 43,
        "aliases": [
          "Shoes of peace"
        ]
      },
      {
        "answer": "Shield of faith",
        "score": 2
      },
      {
        "answer": "Helmet of salvation",
        "score": 3
      },
      {
        "answer": "Sword of the Spirit",
        "score": 4
      }
    ]
  },
  {
    "id": "kings",
    "category": "OLD TESTAMENT",
    "prompt": "Name a king of Judah or Israel.",
    "answers": [
      {
        "answer": "Saul",
        "score": 2
      },
      {
        "answer": "David",
        "score": 1
      },
      {
        "answer": "Solomon",
        "score": 1
      },
      {
        "answer": "Rehoboam",
        "score": 21
      },
      {
        "answer": "Jeroboam",
        "score": 25
      },
      {
        "answer": "Asa",
        "score": 13
      },
      {
        "answer": "Jehoshaphat",
        "score": 34
      },
      {
        "answer": "Jehoram",
        "score": 55
      },
      {
        "answer": "Ahaziah",
        "score": 48
      },
      {
        "answer": "Joash",
        "score": 26
      },
      {
        "answer": "Amaziah",
        "score": 52
      },
      {
        "answer": "Uzziah",
        "score": 39
      },
      {
        "answer": "Jotham",
        "score": 58
      },
      {
        "answer": "Ahaz",
        "score": 18
      },
      {
        "answer": "Hezekiah",
        "score": 4
      },
      {
        "answer": "Manasseh",
        "score": 8
      },
      {
        "answer": "Amon",
        "score": 73
      },
      {
        "answer": "Josiah",
        "score": 5
      },
      {
        "answer": "Jehoahaz",
        "score": 64
      },
      {
        "answer": "Jehoiakim",
        "score": 46
      },
      {
        "answer": "Jehoiachin",
        "score": 69
      },
      {
        "answer": "Zedekiah",
        "score": 15
      },
      {
        "answer": "Omri",
        "score": 71
      },
      {
        "answer": "Ahab",
        "score": 9
      },
      {
        "answer": "Jehu",
        "score": 12
      },
      {
        "answer": "Pekah",
        "score": 84
      },
      {
        "answer": "Hoshea",
        "score": 62
      },
      {
        "answer": "Menahem",
        "score": 88
      },
      {
        "answer": "Pekahiah",
        "score": 94
      }
    ]
  },
  {
    "id": "water",
    "category": "BIBLICAL GEOGRAPHY",
    "prompt": "Name a river or body of water mentioned in the Bible.",
    "answers": [
      {
        "answer": "Jordan River",
        "score": 1,
        "aliases": [
          "Jordan"
        ]
      },
      {
        "answer": "Nile",
        "score": 3
      },
      {
        "answer": "Euphrates",
        "score": 8
      },
      {
        "answer": "Tigris",
        "score": 21
      },
      {
        "answer": "Red Sea",
        "score": 2
      },
      {
        "answer": "Dead Sea",
        "score": 4
      },
      {
        "answer": "Sea of Galilee",
        "score": 5
      },
      {
        "answer": "Mediterranean Sea",
        "score": 14
      },
      {
        "answer": "Jabbok",
        "score": 48
      },
      {
        "answer": "Arnon",
        "score": 66
      },
      {
        "answer": "Kidron",
        "score": 38
      },
      {
        "answer": "Chebar",
        "score": 82
      },
      {
        "answer": "Pishon",
        "score": 91
      },
      {
        "answer": "Gihon",
        "score": 74
      },
      {
        "answer": "Abana",
        "score": 87
      },
      {
        "answer": "Pharpar",
        "score": 96
      },
      {
        "answer": "Brook of Cherith",
        "score": 79,
        "aliases": [
          "Cherith"
        ]
      }
    ]
  },
  {
    "id": "apostles",
    "category": "NEW TESTAMENT",
    "prompt": "Name one of Jesus's 12 apostles.",
    "answers": [
      {
        "answer": "Peter",
        "score": 1,
        "aliases": [
          "Simon Peter",
          "Cephas"
        ]
      },
      {
        "answer": "Andrew",
        "score": 7
      },
      {
        "answer": "James son of Zebedee",
        "score": 22,
        "aliases": [
          "James"
        ]
      },
      {
        "answer": "John",
        "score": 2
      },
      {
        "answer": "Philip",
        "score": 12
      },
      {
        "answer": "Bartholomew",
        "score": 61,
        "aliases": [
          "Nathanael"
        ]
      },
      {
        "answer": "Thomas",
        "score": 4,
        "aliases": [
          "Didymus"
        ]
      },
      {
        "answer": "Matthew",
        "score": 5
      },
      {
        "answer": "James son of Alphaeus",
        "score": 72,
        "aliases": [
          "James the Less"
        ]
      },
      {
        "answer": "Thaddaeus",
        "score": 79,
        "aliases": [
          "Jude",
          "Judas son of James"
        ]
      },
      {
        "answer": "Simon the Zealot",
        "score": 88,
        "aliases": [
          "Simon the Cananaean"
        ]
      },
      {
        "answer": "Judas Iscariot",
        "score": 10
      }
    ]
  },
  {
    "id": "spirit-fruit",
    "category": "NEW TESTAMENT",
    "prompt": "Name a fruit of the Spirit.",
    "answers": [
      {
        "answer": "Love",
        "score": 1
      },
      {
        "answer": "Joy",
        "score": 2
      },
      {
        "answer": "Peace",
        "score": 3
      },
      {
        "answer": "Patience",
        "score": 7,
        "aliases": [
          "Forbearance"
        ]
      },
      {
        "answer": "Kindness",
        "score": 4
      },
      {
        "answer": "Goodness",
        "score": 6
      },
      {
        "answer": "Faithfulness",
        "score": 12
      },
      {
        "answer": "Gentleness",
        "score": 8
      },
      {
        "answer": "Self-control",
        "score": 10,
        "aliases": [
          "Temperance"
        ]
      }
    ]
  },
  {
    "id": "women-ot",
    "category": "OLD TESTAMENT",
    "prompt": "Name a woman in the Old Testament.",
    "answers": [
      {
        "answer": "Eve",
        "score": 1
      },
      {
        "answer": "Sarah",
        "score": 2,
        "aliases": [
          "Sarai"
        ]
      },
      {
        "answer": "Hagar",
        "score": 19
      },
      {
        "answer": "Rebekah",
        "score": 8,
        "aliases": [
          "Rebecca"
        ]
      },
      {
        "answer": "Leah",
        "score": 7
      },
      {
        "answer": "Rachel",
        "score": 3
      },
      {
        "answer": "Miriam",
        "score": 5
      },
      {
        "answer": "Rahab",
        "score": 11
      },
      {
        "answer": "Deborah",
        "score": 9
      },
      {
        "answer": "Jael",
        "score": 44
      },
      {
        "answer": "Ruth",
        "score": 1
      },
      {
        "answer": "Naomi",
        "score": 4
      },
      {
        "answer": "Hannah",
        "score": 3
      },
      {
        "answer": "Abigail",
        "score": 6
      },
      {
        "answer": "Esther",
        "score": 1
      },
      {
        "answer": "Vashti",
        "score": 34
      },
      {
        "answer": "Bathsheba",
        "score": 15
      },
      {
        "answer": "Delilah",
        "score": 5
      },
      {
        "answer": "Jezebel",
        "score": 8
      },
      {
        "answer": "Athaliah",
        "score": 67
      },
      {
        "answer": "Huldah",
        "score": 81
      },
      {
        "answer": "Zipporah",
        "score": 27
      },
      {
        "answer": "Jochebed",
        "score": 58
      },
      {
        "answer": "Michal",
        "score": 31
      },
      {
        "answer": "Tamar",
        "score": 12
      },
      {
        "answer": "Peninnah",
        "score": 88
      }
    ]
  },
  {
    "id": "paul-places",
    "category": "NEW TESTAMENT",
    "prompt": "Name a city Paul visited or traveled through.",
    "answers": [
      {
        "answer": "Jerusalem",
        "score": 1
      },
      {
        "answer": "Antioch",
        "score": 5
      },
      {
        "answer": "Tarsus",
        "score": 16
      },
      {
        "answer": "Iconium",
        "score": 34
      },
      {
        "answer": "Lystra",
        "score": 27
      },
      {
        "answer": "Derbe",
        "score": 43
      },
      {
        "answer": "Troas",
        "score": 32
      },
      {
        "answer": "Philippi",
        "score": 6
      },
      {
        "answer": "Thessalonica",
        "score": 8
      },
      {
        "answer": "Berea",
        "score": 18
      },
      {
        "answer": "Athens",
        "score": 2
      },
      {
        "answer": "Corinth",
        "score": 3
      },
      {
        "answer": "Ephesus",
        "score": 2
      },
      {
        "answer": "Miletus",
        "score": 21
      },
      {
        "answer": "Tyre",
        "score": 9
      },
      {
        "answer": "Caesarea",
        "score": 13
      },
      {
        "answer": "Rome",
        "score": 1
      },
      {
        "answer": "Paphos",
        "score": 47
      },
      {
        "answer": "Perga",
        "score": 52
      },
      {
        "answer": "Assos",
        "score": 68
      },
      {
        "answer": "Myra",
        "score": 56
      },
      {
        "answer": "Syracuse",
        "score": 73
      },
      {
        "answer": "Rhegium",
        "score": 91
      },
      {
        "answer": "Puteoli",
        "score": 84
      }
    ]
  },
  {
    "id": "ot-books",
    "category": "OLD TESTAMENT",
    "prompt": "Name a book of the Old Testament.",
    "answers": [
      {
        "answer": "Genesis",
        "score": 1
      },
      {
        "answer": "Exodus",
        "score": 2
      },
      {
        "answer": "Leviticus",
        "score": 18
      },
      {
        "answer": "Numbers",
        "score": 4
      },
      {
        "answer": "Deuteronomy",
        "score": 8
      },
      {
        "answer": "Joshua",
        "score": 2
      },
      {
        "answer": "Judges",
        "score": 2
      },
      {
        "answer": "Ruth",
        "score": 2
      },
      {
        "answer": "1 Samuel",
        "score": 7,
        "aliases": [
          "First Samuel"
        ]
      },
      {
        "answer": "2 Samuel",
        "score": 9,
        "aliases": [
          "Second Samuel"
        ]
      },
      {
        "answer": "1 Kings",
        "score": 5
      },
      {
        "answer": "2 Kings",
        "score": 6
      },
      {
        "answer": "1 Chronicles",
        "score": 14
      },
      {
        "answer": "2 Chronicles",
        "score": 16
      },
      {
        "answer": "Ezra",
        "score": 12
      },
      {
        "answer": "Nehemiah",
        "score": 8
      },
      {
        "answer": "Esther",
        "score": 2
      },
      {
        "answer": "Job",
        "score": 3
      },
      {
        "answer": "Psalms",
        "score": 1,
        "aliases": [
          "Psalm"
        ]
      },
      {
        "answer": "Proverbs",
        "score": 2
      },
      {
        "answer": "Ecclesiastes",
        "score": 15
      },
      {
        "answer": "Song of Solomon",
        "score": 12,
        "aliases": [
          "Song of Songs"
        ]
      },
      {
        "answer": "Isaiah",
        "score": 2
      },
      {
        "answer": "Jeremiah",
        "score": 3
      },
      {
        "answer": "Lamentations",
        "score": 24
      },
      {
        "answer": "Ezekiel",
        "score": 4
      },
      {
        "answer": "Daniel",
        "score": 1
      },
      {
        "answer": "Hosea",
        "score": 8
      },
      {
        "answer": "Joel",
        "score": 15
      },
      {
        "answer": "Amos",
        "score": 7
      },
      {
        "answer": "Obadiah",
        "score": 62
      },
      {
        "answer": "Jonah",
        "score": 2
      },
      {
        "answer": "Micah",
        "score": 6
      },
      {
        "answer": "Nahum",
        "score": 44
      },
      {
        "answer": "Habakkuk",
        "score": 58
      },
      {
        "answer": "Zephaniah",
        "score": 49
      },
      {
        "answer": "Haggai",
        "score": 41
      },
      {
        "answer": "Zechariah",
        "score": 5
      },
      {
        "answer": "Malachi",
        "score": 2
      }
    ]
  },
  {
    "id": "miracles",
    "category": "NEW TESTAMENT",
    "prompt": "Name a miracle performed by Jesus.",
    "answers": [
      {
        "answer": "Water into wine",
        "score": 5
      },
      {
        "answer": "Feeding the five thousand",
        "score": 1
      },
      {
        "answer": "Walking on water",
        "score": 2
      },
      {
        "answer": "Calming the storm",
        "score": 3
      },
      {
        "answer": "Healing a leper",
        "score": 6
      },
      {
        "answer": "Healing the blind",
        "score": 4
      },
      {
        "answer": "Raising Lazarus",
        "score": 3
      },
      {
        "answer": "Healing the paralytic",
        "score": 12
      },
      {
        "answer": "Raising Jairus's daughter",
        "score": 19
      },
      {
        "answer": "Healing the centurion's servant",
        "score": 24
      },
      {
        "answer": "Coin in the fish's mouth",
        "score": 71
      },
      {
        "answer": "Catching 153 fish",
        "score": 86
      },
      {
        "answer": "Healing Malchus's ear",
        "score": 91
      }
    ]
  },
  {
    "id": "parables",
    "category": "NEW TESTAMENT",
    "prompt": "Name a parable told by Jesus.",
    "answers": [
      {
        "answer": "Good Samaritan",
        "score": 1
      },
      {
        "answer": "Prodigal Son",
        "score": 1
      },
      {
        "answer": "Sower",
        "score": 2,
        "aliases": [
          "Parable of the Sower"
        ]
      },
      {
        "answer": "Mustard Seed",
        "score": 5
      },
      {
        "answer": "Lost Sheep",
        "score": 2
      },
      {
        "answer": "Ten Virgins",
        "score": 8
      },
      {
        "answer": "Talents",
        "score": 6
      },
      {
        "answer": "Rich Fool",
        "score": 14
      },
      {
        "answer": "Persistent Widow",
        "score": 22
      },
      {
        "answer": "Unforgiving Servant",
        "score": 19
      },
      {
        "answer": "Workers in the Vineyard",
        "score": 16
      },
      {
        "answer": "Hidden Treasure",
        "score": 11
      },
      {
        "answer": "Pearl of Great Price",
        "score": 13
      },
      {
        "answer": "Barren Fig Tree",
        "score": 43
      },
      {
        "answer": "Two Builders",
        "score": 9
      },
      {
        "answer": "Pharisee and the Tax Collector",
        "score": 34
      }
    ]
  },
  {
    "id": "tribes",
    "category": "OLD TESTAMENT",
    "prompt": "Name one of the tribes of Israel.",
    "answers": [
      {
        "answer": "Judah",
        "score": 1
      },
      {
        "answer": "Reuben",
        "score": 8
      },
      {
        "answer": "Simeon",
        "score": 16
      },
      {
        "answer": "Levi",
        "score": 4
      },
      {
        "answer": "Dan",
        "score": 14
      },
      {
        "answer": "Naphtali",
        "score": 32
      },
      {
        "answer": "Gad",
        "score": 12
      },
      {
        "answer": "Asher",
        "score": 9
      },
      {
        "answer": "Issachar",
        "score": 44
      },
      {
        "answer": "Zebulun",
        "score": 61
      },
      {
        "answer": "Benjamin",
        "score": 2
      },
      {
        "answer": "Joseph",
        "score": 1
      },
      {
        "answer": "Ephraim",
        "score": 7
      },
      {
        "answer": "Manasseh",
        "score": 6
      }
    ]
  },
  {
    "id": "mountains",
    "category": "BIBLICAL GEOGRAPHY",
    "prompt": "Name a mountain mentioned in the Bible.",
    "answers": [
      {
        "answer": "Sinai",
        "score": 1
      },
      {
        "answer": "Horeb",
        "score": 8
      },
      {
        "answer": "Ararat",
        "score": 4
      },
      {
        "answer": "Zion",
        "score": 2
      },
      {
        "answer": "Carmel",
        "score": 5
      },
      {
        "answer": "Moriah",
        "score": 13
      },
      {
        "answer": "Nebo",
        "score": 17
      },
      {
        "answer": "Hermon",
        "score": 19
      },
      {
        "answer": "Tabor",
        "score": 11
      },
      {
        "answer": "Gilboa",
        "score": 28
      },
      {
        "answer": "Ebal",
        "score": 51
      },
      {
        "answer": "Gerizim",
        "score": 56
      },
      {
        "answer": "Seir",
        "score": 42
      },
      {
        "answer": "Olivet",
        "score": 6
      }
    ]
  },
  {
    "id": "characters-exile",
    "category": "OLD TESTAMENT",
    "prompt": "Name a person associated with the Babylonian exile.",
    "answers": [
      {
        "answer": "Daniel",
        "score": 1
      },
      {
        "answer": "Ezekiel",
        "score": 4
      },
      {
        "answer": "Shadrach",
        "score": 18
      },
      {
        "answer": "Meshach",
        "score": 21
      },
      {
        "answer": "Abednego",
        "score": 23
      },
      {
        "answer": "Jeremiah",
        "score": 2
      },
      {
        "answer": "Baruch",
        "score": 38
      },
      {
        "answer": "Jehoiachin",
        "score": 29
      },
      {
        "answer": "Zedekiah",
        "score": 8
      },
      {
        "answer": "Hananiah",
        "score": 31
      },
      {
        "answer": "Mishael",
        "score": 55
      },
      {
        "answer": "Azariah",
        "score": 33
      }
    ]
  },
  {
    "id": "occupations",
    "category": "BIBLICAL KNOWLEDGE",
    "prompt": "Name an occupation held by someone in the Bible.",
    "answers": [
      {
        "answer": "Shepherd",
        "score": 1
      },
      {
        "answer": "Fisherman",
        "score": 2
      },
      {
        "answer": "Carpenter",
        "score": 3
      },
      {
        "answer": "Tax collector",
        "score": 4
      },
      {
        "answer": "Tentmaker",
        "score": 12
      },
      {
        "answer": "Physician",
        "score": 8
      },
      {
        "answer": "Scribe",
        "score": 5
      },
      {
        "answer": "Cupbearer",
        "score": 17
      },
      {
        "answer": "Potter",
        "score": 11
      },
      {
        "answer": "Farmer",
        "score": 3
      },
      {
        "answer": "Soldier",
        "score": 2
      },
      {
        "answer": "Perfumer",
        "score": 27
      },
      {
        "answer": "Weaver",
        "score": 19
      },
      {
        "answer": "Midwife",
        "score": 14
      },
      {
        "answer": "Jailer",
        "score": 7
      }
    ]
  },
  {
    "id": "revelation-churches",
    "category": "NEW TESTAMENT",
    "prompt": "Name one of the seven churches in Revelation.",
    "answers": [
      {
        "answer": "Ephesus",
        "score": 1
      },
      {
        "answer": "Smyrna",
        "score": 13
      },
      {
        "answer": "Pergamum",
        "score": 31,
        "aliases": [
          "Pergamos"
        ]
      },
      {
        "answer": "Thyatira",
        "score": 37
      },
      {
        "answer": "Sardis",
        "score": 21
      },
      {
        "answer": "Philadelphia",
        "score": 3
      },
      {
        "answer": "Laodicea",
        "score": 6
      }
    ]
  },
  {
    "id": "paul-companions",
    "category": "NEW TESTAMENT",
    "prompt": "Name a companion or coworker of Paul.",
    "answers": [
      {
        "answer": "Barnabas",
        "score": 2
      },
      {
        "answer": "Silas",
        "score": 4
      },
      {
        "answer": "Timothy",
        "score": 1
      },
      {
        "answer": "Titus",
        "score": 3
      },
      {
        "answer": "Luke",
        "score": 1
      },
      {
        "answer": "John Mark",
        "score": 5,
        "aliases": [
          "Mark"
        ]
      },
      {
        "answer": "Priscilla",
        "score": 9
      },
      {
        "answer": "Aquila",
        "score": 8
      },
      {
        "answer": "Tychicus",
        "score": 38
      },
      {
        "answer": "Aristarchus",
        "score": 43
      },
      {
        "answer": "Epaphroditus",
        "score": 72
      },
      {
        "answer": "Onesimus",
        "score": 28
      },
      {
        "answer": "Sopater",
        "score": 69
      },
      {
        "answer": "Gaius",
        "score": 12
      },
      {
        "answer": "Erastus",
        "score": 33
      },
      {
        "answer": "Demas",
        "score": 17
      },
      {
        "answer": "Crescens",
        "score": 83
      },
      {
        "answer": "Trophimus",
        "score": 57
      }
    ]
  },
  {
    "id": "eden-rivers",
    "category": "BIBLICAL GEOGRAPHY",
    "prompt": "Name one of the four rivers associated with Eden.",
    "answers": [
      {
        "answer": "Pishon",
        "score": 77
      },
      {
        "answer": "Gihon",
        "score": 56
      },
      {
        "answer": "Tigris",
        "score": 12
      },
      {
        "answer": "Euphrates",
        "score": 4
      }
    ]
  },
  {
    "id": "moses-family",
    "category": "OLD TESTAMENT",
    "prompt": "Name a member of Moses's family.",
    "answers": [
      {
        "answer": "Aaron",
        "score": 1
      },
      {
        "answer": "Miriam",
        "score": 3
      },
      {
        "answer": "Zipporah",
        "score": 12
      },
      {
        "answer": "Jochebed",
        "score": 29
      },
      {
        "answer": "Amram",
        "score": 23
      },
      {
        "answer": "Gershom",
        "score": 42
      },
      {
        "answer": "Eliezer",
        "score": 31
      }
    ]
  },
  {
    "id": "beatitudes",
    "category": "NEW TESTAMENT",
    "prompt": "Name a group called blessed in the Beatitudes.",
    "answers": [
      {
        "answer": "Poor in spirit",
        "score": 3
      },
      {
        "answer": "Those who mourn",
        "score": 5
      },
      {
        "answer": "The meek",
        "score": 1
      },
      {
        "answer": "Those who hunger and thirst for righteousness",
        "score": 27
      },
      {
        "answer": "The merciful",
        "score": 4
      },
      {
        "answer": "Pure in heart",
        "score": 2
      },
      {
        "answer": "Peacemakers",
        "score": 2
      },
      {
        "answer": "Persecuted for righteousness",
        "score": 18
      }
    ]
  },
  {
    "id": "feasts",
    "category": "OLD TESTAMENT",
    "prompt": "Name a biblical feast or festival.",
    "answers": [
      {
        "answer": "Passover",
        "score": 1
      },
      {
        "answer": "Unleavened Bread",
        "score": 4
      },
      {
        "answer": "Feast of Weeks",
        "score": 17,
        "aliases": [
          "Weeks",
          "Shavuot"
        ]
      },
      {
        "answer": "Firstfruits",
        "score": 12
      },
      {
        "answer": "Feast of Trumpets",
        "score": 14
      },
      {
        "answer": "Day of Atonement",
        "score": 2
      },
      {
        "answer": "Feast of Tabernacles",
        "score": 3,
        "aliases": [
          "Tabernacles",
          "Booths"
        ]
      },
      {
        "answer": "Purim",
        "score": 8
      },
      {
        "answer": "Feast of Dedication",
        "score": 19,
        "aliases": [
          "Dedication",
          "Hanukkah"
        ]
      }
    ]
  },
  {
    "id": "nativity",
    "category": "NEW TESTAMENT",
    "prompt": "Name someone in the Nativity narratives.",
    "answers": [
      {
        "answer": "Mary",
        "score": 1
      },
      {
        "answer": "Joseph",
        "score": 2
      },
      {
        "answer": "Jesus",
        "score": 1
      },
      {
        "answer": "Elizabeth",
        "score": 9
      },
      {
        "answer": "Zechariah",
        "score": 12
      },
      {
        "answer": "Simeon",
        "score": 18
      },
      {
        "answer": "Anna",
        "score": 7
      },
      {
        "answer": "Herod",
        "score": 3
      },
      {
        "answer": "Gabriel",
        "score": 2
      },
      {
        "answer": "Shepherds",
        "score": 2
      },
      {
        "answer": "Magi",
        "score": 4,
        "aliases": [
          "Wise Men"
        ]
      }
    ]
  },
  {
    "id": "armor-weapons",
    "category": "BIBLICAL KNOWLEDGE",
    "prompt": "Name a weapon or weapon-like item mentioned in the Bible.",
    "answers": [
      {
        "answer": "Sword",
        "score": 1
      },
      {
        "answer": "Spear",
        "score": 2
      },
      {
        "answer": "Bow",
        "score": 3
      },
      {
        "answer": "Sling",
        "score": 4
      },
      {
        "answer": "Arrow",
        "score": 2
      },
      {
        "answer": "Javelin",
        "score": 8
      },
      {
        "answer": "Dagger",
        "score": 12
      },
      {
        "answer": "Shield",
        "score": 1
      },
      {
        "answer": "Battle axe",
        "score": 17
      },
      {
        "answer": "Club",
        "score": 9
      },
      {
        "answer": "Truncheon",
        "score": 68
      },
      {
        "answer": "Goad",
        "score": 33
      },
      {
        "answer": "Ram's horn",
        "score": 11,
        "aliases": [
          "Shofar"
        ]
      }
    ]
  },
  {
    "id": "apostolic-acts",
    "category": "NEW TESTAMENT",
    "prompt": "Name a person mentioned in the Book of Acts.",
    "answers": [
      {
        "answer": "Peter",
        "score": 1
      },
      {
        "answer": "John",
        "score": 1
      },
      {
        "answer": "Stephen",
        "score": 2
      },
      {
        "answer": "Philip",
        "score": 3
      },
      {
        "answer": "Barnabas",
        "score": 4
      },
      {
        "answer": "Paul",
        "score": 1
      },
      {
        "answer": "Ananias",
        "score": 8
      },
      {
        "answer": "Cornelius",
        "score": 11
      },
      {
        "answer": "Apollos",
        "score": 12
      },
      {
        "answer": "Gamaliel",
        "score": 19
      },
      {
        "answer": "Eutychus",
        "score": 53
      },
      {
        "answer": "Sergius Paulus",
        "score": 38
      },
      {
        "answer": "Lydia",
        "score": 3
      },
      {
        "answer": "Priscilla",
        "score": 7
      },
      {
        "answer": "Simon the Tanner",
        "score": 44
      },
      {
        "answer": "Tabitha",
        "score": 18,
        "aliases": [
          "Dorcas"
        ]
      },
      {
        "answer": "Agabus",
        "score": 31
      },
      {
        "answer": "Crispus",
        "score": 22
      },
      {
        "answer": "Gallio",
        "score": 48
      }
    ]
  },
  {
    "id": "prophets-major",
    "category": "OLD TESTAMENT",
    "prompt": "Name one of the Major Prophets.",
    "answers": [
      {
        "answer": "Isaiah",
        "score": 1
      },
      {
        "answer": "Jeremiah",
        "score": 2
      },
      {
        "answer": "Lamentations",
        "score": 16
      },
      {
        "answer": "Ezekiel",
        "score": 3
      },
      {
        "answer": "Daniel",
        "score": 1
      }
    ]
  },
  {
    "id": "creation",
    "category": "OLD TESTAMENT",
    "prompt": "Name something created in Genesis 1.",
    "answers": [
      {
        "answer": "Light",
        "score": 1
      },
      {
        "answer": "Sky",
        "score": 2,
        "aliases": [
          "Heavens",
          "Expanse"
        ]
      },
      {
        "answer": "Land",
        "score": 3
      },
      {
        "answer": "Seas",
        "score": 4
      },
      {
        "answer": "Sun",
        "score": 1
      },
      {
        "answer": "Moon",
        "score": 1
      },
      {
        "answer": "Stars",
        "score": 2
      },
      {
        "answer": "Birds",
        "score": 2
      },
      {
        "answer": "Fish",
        "score": 2
      },
      {
        "answer": "Livestock",
        "score": 7
      },
      {
        "answer": "Creeping things",
        "score": 22
      },
      {
        "answer": "Humankind",
        "score": 3,
        "aliases": [
          "Man",
          "Human beings"
        ]
      },
      {
        "answer": "Vegetation",
        "score": 8,
        "aliases": [
          "Plants",
          "Trees",
          "Grass"
        ]
      }
    ]
  },
  {
    "id": "biblical-objects",
    "category": "BIBLICAL KNOWLEDGE",
    "prompt": "Name an object from a Bible story or worship practice.",
    "answers": [
      {
        "answer": "Sling",
        "score": 2
      },
      {
        "answer": "Staff",
        "score": 1
      },
      {
        "answer": "Ark",
        "score": 2
      },
      {
        "answer": "Lampstand",
        "score": 8
      },
      {
        "answer": "Trumpet",
        "score": 2
      },
      {
        "answer": "Manna",
        "score": 3
      },
      {
        "answer": "Alabaster jar",
        "score": 14
      },
      {
        "answer": "Ephod",
        "score": 31
      },
      {
        "answer": "Urim and Thummim",
        "score": 88
      },
      {
        "answer": "Scroll",
        "score": 2
      },
      {
        "answer": "Censer",
        "score": 22
      },
      {
        "answer": "Tabernacle",
        "score": 4
      },
      {
        "answer": "Bronze serpent",
        "score": 18
      },
      {
        "answer": "Priestly breastpiece",
        "score": 36
      }
    ]
  },
  {
    "id": "women-nt",
    "category": "NEW TESTAMENT",
    "prompt": "Name a woman mentioned in the New Testament.",
    "answers": [
      {
        "answer": "Mary",
        "score": 1
      },
      {
        "answer": "Martha",
        "score": 2
      },
      {
        "answer": "Elizabeth",
        "score": 5
      },
      {
        "answer": "Mary Magdalene",
        "score": 3
      },
      {
        "answer": "Priscilla",
        "score": 8
      },
      {
        "answer": "Lydia",
        "score": 4
      },
      {
        "answer": "Phoebe",
        "score": 15
      },
      {
        "answer": "Tabitha",
        "score": 18,
        "aliases": [
          "Dorcas"
        ]
      },
      {
        "answer": "Junia",
        "score": 39
      },
      {
        "answer": "Lois",
        "score": 19
      },
      {
        "answer": "Eunice",
        "score": 22
      },
      {
        "answer": "Sapphira",
        "score": 27
      },
      {
        "answer": "Damaris",
        "score": 36
      },
      {
        "answer": "Persis",
        "score": 68
      },
      {
        "answer": "Rhoda",
        "score": 24
      },
      {
        "answer": "Tryphena",
        "score": 73
      },
      {
        "answer": "Tryphosa",
        "score": 76
      },
      {
        "answer": "Euodia",
        "score": 58
      },
      {
        "answer": "Syntyche",
        "score": 61
      }
    ]
  },
  {
    "id": "biblical-covenants",
    "category": "BIBLICAL KNOWLEDGE",
    "prompt": "Name a person with whom God made a covenant.",
    "answers": [
      {
        "answer": "Noah",
        "score": 1
      },
      {
        "answer": "Abraham",
        "score": 1
      },
      {
        "answer": "Isaac",
        "score": 3
      },
      {
        "answer": "Jacob",
        "score": 4
      },
      {
        "answer": "Moses",
        "score": 2
      },
      {
        "answer": "David",
        "score": 2
      },
      {
        "answer": "Phinehas",
        "score": 38
      }
    ]
  },
  {
    "id": "biblical-locations",
    "category": "BIBLICAL GEOGRAPHY",
    "prompt": "Name a place or region in the Bible.",
    "answers": [
      {
        "answer": "Bethlehem",
        "score": 1
      },
      {
        "answer": "Jerusalem",
        "score": 1
      },
      {
        "answer": "Nazareth",
        "score": 2
      },
      {
        "answer": "Jericho",
        "score": 2
      },
      {
        "answer": "Capernaum",
        "score": 5
      },
      {
        "answer": "Babylon",
        "score": 3
      },
      {
        "answer": "Nineveh",
        "score": 4
      },
      {
        "answer": "Sodom",
        "score": 3
      },
      {
        "answer": "Gomorrah",
        "score": 8
      },
      {
        "answer": "Shiloh",
        "score": 11
      },
      {
        "answer": "Bethel",
        "score": 4
      },
      {
        "answer": "Hebron",
        "score": 5
      },
      {
        "answer": "Gethsemane",
        "score": 9
      },
      {
        "answer": "Patmos",
        "score": 16
      },
      {
        "answer": "Joppa",
        "score": 7
      },
      {
        "answer": "Emmaus",
        "score": 14
      },
      {
        "answer": "Shunem",
        "score": 31
      },
      {
        "answer": "En Gedi",
        "score": 24
      },
      {
        "answer": "Mahanaim",
        "score": 62
      },
      {
        "answer": "Zarephath",
        "score": 54
      }
    ]
  }
];
