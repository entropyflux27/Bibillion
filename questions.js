/*
 BIBILLION QUESTION BANK
 Add question objects to this array. Each answer has a fixed rarity score (1–99).
 Optional aliases accept alternate names/spellings without changing the score.
*/
const questions = [
  {
    "id": "jacob-sons",
    "category": "OLD TESTAMENT",
    "prompt": "Name a son of Jacob.",
    "answers": [
      {
        "answer": "Reuben",
        "score": 12
      },
      {
        "answer": "Simeon",
        "score": 35
      },
      {
        "answer": "Levi",
        "score": 20
      },
      {
        "answer": "Judah",
        "score": 5
      },
      {
        "answer": "Dan",
        "score": 42
      },
      {
        "answer": "Naphtali",
        "score": 67
      },
      {
        "answer": "Gad",
        "score": 48
      },
      {
        "answer": "Asher",
        "score": 30
      },
      {
        "answer": "Issachar",
        "score": 74
      },
      {
        "answer": "Zebulun",
        "score": 91
      },
      {
        "answer": "Joseph",
        "score": 3
      },
      {
        "answer": "Benjamin",
        "score": 15
      }
    ]
  },
  {
    "id": "minor-prophets",
    "category": "OLD TESTAMENT",
    "prompt": "Name one of the twelve Minor Prophets.",
    "answers": [
      {
        "answer": "Jonah",
        "score": 5
      },
      {
        "answer": "Micah",
        "score": 17
      },
      {
        "answer": "Amos",
        "score": 22
      },
      {
        "answer": "Hosea",
        "score": 28
      },
      {
        "answer": "Joel",
        "score": 33
      },
      {
        "answer": "Nahum",
        "score": 57
      },
      {
        "answer": "Habakkuk",
        "score": 72
      },
      {
        "answer": "Zephaniah",
        "score": 79
      },
      {
        "answer": "Haggai",
        "score": 64
      },
      {
        "answer": "Zechariah",
        "score": 13
      },
      {
        "answer": "Malachi",
        "score": 9
      },
      {
        "answer": "Obadiah",
        "score": 96
      }
    ]
  },
  {
    "id": "paul-cities",
    "category": "NEW TESTAMENT",
    "prompt": "Name a city visited by Paul.",
    "answers": [
      {
        "answer": "Rome",
        "score": 5
      },
      {
        "answer": "Corinth",
        "score": 12
      },
      {
        "answer": "Ephesus",
        "score": 16
      },
      {
        "answer": "Athens",
        "score": 8
      },
      {
        "answer": "Jerusalem",
        "score": 3
      },
      {
        "answer": "Philippi",
        "score": 25
      },
      {
        "answer": "Antioch",
        "score": 19
      },
      {
        "answer": "Thessalonica",
        "score": 38
      },
      {
        "answer": "Iconium",
        "score": 58
      },
      {
        "answer": "Lystra",
        "score": 66
      },
      {
        "answer": "Derbe",
        "score": 73
      },
      {
        "answer": "Troas",
        "score": 51
      },
      {
        "answer": "Miletus",
        "score": 61
      },
      {
        "answer": "Paphos",
        "score": 81
      },
      {
        "answer": "Berea",
        "score": 43
      },
      {
        "answer": "Tyre",
        "score": 47
      },
      {
        "answer": "Caesarea",
        "score": 32
      }
    ]
  },
  {
    "id": "ot-women",
    "category": "OLD TESTAMENT",
    "prompt": "Name a woman in the Old Testament.",
    "answers": [
      {
        "answer": "Eve",
        "score": 2
      },
      {
        "answer": "Sarah",
        "score": 4
      },
      {
        "answer": "Ruth",
        "score": 6
      },
      {
        "answer": "Esther",
        "score": 8
      },
      {
        "answer": "Rebekah",
        "score": 13,
        "aliases": [
          "Rebecca"
        ]
      },
      {
        "answer": "Rachel",
        "score": 10
      },
      {
        "answer": "Leah",
        "score": 21
      },
      {
        "answer": "Miriam",
        "score": 24
      },
      {
        "answer": "Deborah",
        "score": 32
      },
      {
        "answer": "Hannah",
        "score": 18
      },
      {
        "answer": "Jael",
        "score": 72
      },
      {
        "answer": "Huldah",
        "score": 89
      },
      {
        "answer": "Abigail",
        "score": 16
      },
      {
        "answer": "Zipporah",
        "score": 67
      },
      {
        "answer": "Tamar",
        "score": 28
      },
      {
        "answer": "Vashti",
        "score": 76
      },
      {
        "answer": "Bathsheba",
        "score": 34
      },
      {
        "answer": "Naomi",
        "score": 14
      },
      {
        "answer": "Delilah",
        "score": 19
      },
      {
        "answer": "Rahab",
        "score": 23
      },
      {
        "answer": "Jochebed",
        "score": 82
      },
      {
        "answer": "Michal",
        "score": 55
      },
      {
        "answer": "Peninnah",
        "score": 91
      }
    ]
  },
  {
    "id": "apostles",
    "category": "NEW TESTAMENT",
    "prompt": "Name one of Jesus' twelve apostles.",
    "answers": [
      {
        "answer": "Peter",
        "score": 2
      },
      {
        "answer": "John",
        "score": 3
      },
      {
        "answer": "James",
        "score": 5
      },
      {
        "answer": "Andrew",
        "score": 12
      },
      {
        "answer": "Thomas",
        "score": 8
      },
      {
        "answer": "Matthew",
        "score": 10
      },
      {
        "answer": "Philip",
        "score": 17
      },
      {
        "answer": "Bartholomew",
        "score": 71,
        "aliases": [
          "Nathanael"
        ]
      },
      {
        "answer": "Thaddeus",
        "score": 82,
        "aliases": [
          "Judas son of James",
          "Jude"
        ]
      },
      {
        "answer": "Simon the Zealot",
        "score": 89,
        "aliases": [
          "Simon the Canaanite"
        ]
      },
      {
        "answer": "James son of Alphaeus",
        "score": 93,
        "aliases": [
          "James the Less"
        ]
      },
      {
        "answer": "Judas Iscariot",
        "score": 22
      }
    ]
  },
  {
    "id": "ot-books",
    "category": "BIBLICAL KNOWLEDGE",
    "prompt": "Name a book of the Old Testament.",
    "answers": [
      {
        "answer": "Genesis",
        "score": 2
      },
      {
        "answer": "Exodus",
        "score": 4
      },
      {
        "answer": "Leviticus",
        "score": 24
      },
      {
        "answer": "Numbers",
        "score": 7
      },
      {
        "answer": "Deuteronomy",
        "score": 18
      },
      {
        "answer": "Joshua",
        "score": 6
      },
      {
        "answer": "Judges",
        "score": 5
      },
      {
        "answer": "Ruth",
        "score": 8
      },
      {
        "answer": "1 Samuel",
        "score": 14,
        "aliases": [
          "First Samuel"
        ]
      },
      {
        "answer": "2 Samuel",
        "score": 17,
        "aliases": [
          "Second Samuel"
        ]
      },
      {
        "answer": "1 Kings",
        "score": 11
      },
      {
        "answer": "2 Kings",
        "score": 15
      },
      {
        "answer": "Ezra",
        "score": 28
      },
      {
        "answer": "Nehemiah",
        "score": 19
      },
      {
        "answer": "Esther",
        "score": 9
      },
      {
        "answer": "Job",
        "score": 15
      },
      {
        "answer": "Psalms",
        "score": 3
      },
      {
        "answer": "Proverbs",
        "score": 5
      },
      {
        "answer": "Ecclesiastes",
        "score": 27
      },
      {
        "answer": "Song of Solomon",
        "score": 30,
        "aliases": [
          "Song of Songs"
        ]
      },
      {
        "answer": "Isaiah",
        "score": 7
      },
      {
        "answer": "Jeremiah",
        "score": 10
      },
      {
        "answer": "Lamentations",
        "score": 38
      },
      {
        "answer": "Ezekiel",
        "score": 16
      },
      {
        "answer": "Daniel",
        "score": 4
      },
      {
        "answer": "Hosea",
        "score": 20
      },
      {
        "answer": "Joel",
        "score": 33
      },
      {
        "answer": "Amos",
        "score": 22
      },
      {
        "answer": "Obadiah",
        "score": 67
      },
      {
        "answer": "Jonah",
        "score": 6
      },
      {
        "answer": "Micah",
        "score": 17
      },
      {
        "answer": "Nahum",
        "score": 55
      },
      {
        "answer": "Habakkuk",
        "score": 81
      },
      {
        "answer": "Zephaniah",
        "score": 73
      },
      {
        "answer": "Haggai",
        "score": 63
      },
      {
        "answer": "Zechariah",
        "score": 13
      },
      {
        "answer": "Malachi",
        "score": 8
      }
    ]
  },
  {
    "id": "judges",
    "category": "OLD TESTAMENT",
    "prompt": "Name a judge of Israel.",
    "answers": [
      {
        "answer": "Samson",
        "score": 5
      },
      {
        "answer": "Gideon",
        "score": 8
      },
      {
        "answer": "Deborah",
        "score": 12
      },
      {
        "answer": "Samuel",
        "score": 6
      },
      {
        "answer": "Ehud",
        "score": 43
      },
      {
        "answer": "Othniel",
        "score": 57
      },
      {
        "answer": "Barak",
        "score": 24
      },
      {
        "answer": "Jephthah",
        "score": 68
      },
      {
        "answer": "Tola",
        "score": 83
      },
      {
        "answer": "Jair",
        "score": 76
      },
      {
        "answer": "Ibzan",
        "score": 91
      },
      {
        "answer": "Elon",
        "score": 87
      },
      {
        "answer": "Abdon",
        "score": 94
      },
      {
        "answer": "Shamgar",
        "score": 89
      }
    ]
  },
  {
    "id": "rivers",
    "category": "BIBLICAL GEOGRAPHY",
    "prompt": "Name a river mentioned in the Bible.",
    "answers": [
      {
        "answer": "Jordan",
        "score": 2
      },
      {
        "answer": "Nile",
        "score": 5
      },
      {
        "answer": "Euphrates",
        "score": 12
      },
      {
        "answer": "Tigris",
        "score": 26
      },
      {
        "answer": "Jabbok",
        "score": 69
      },
      {
        "answer": "Arnon",
        "score": 77
      },
      {
        "answer": "Chebar",
        "score": 90
      },
      {
        "answer": "Pishon",
        "score": 84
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
        "score": 92
      },
      {
        "answer": "Kidron",
        "score": 33
      }
    ]
  },
  {
    "id": "kings",
    "category": "OLD TESTAMENT",
    "prompt": "Name a king of Israel or Judah.",
    "answers": [
      {
        "answer": "David",
        "score": 2
      },
      {
        "answer": "Solomon",
        "score": 3
      },
      {
        "answer": "Saul",
        "score": 5
      },
      {
        "answer": "Hezekiah",
        "score": 17
      },
      {
        "answer": "Josiah",
        "score": 21
      },
      {
        "answer": "Ahab",
        "score": 29
      },
      {
        "answer": "Jehoshaphat",
        "score": 43
      },
      {
        "answer": "Uzziah",
        "score": 58
      },
      {
        "answer": "Jotham",
        "score": 64
      },
      {
        "answer": "Manasseh",
        "score": 25
      },
      {
        "answer": "Jehoiachin",
        "score": 79
      },
      {
        "answer": "Zedekiah",
        "score": 70
      },
      {
        "answer": "Omri",
        "score": 81
      },
      {
        "answer": "Pekah",
        "score": 89
      },
      {
        "answer": "Jeroboam",
        "score": 19
      },
      {
        "answer": "Rehoboam",
        "score": 14
      },
      {
        "answer": "Asa",
        "score": 22
      },
      {
        "answer": "Jehu",
        "score": 35
      },
      {
        "answer": "Amaziah",
        "score": 52
      },
      {
        "answer": "Ahaz",
        "score": 31
      }
    ]
  },
  {
    "id": "nt-women",
    "category": "NEW TESTAMENT",
    "prompt": "Name a woman mentioned in the New Testament.",
    "answers": [
      {
        "answer": "Mary",
        "score": 2
      },
      {
        "answer": "Martha",
        "score": 5
      },
      {
        "answer": "Elizabeth",
        "score": 8
      },
      {
        "answer": "Mary Magdalene",
        "score": 12
      },
      {
        "answer": "Priscilla",
        "score": 28
      },
      {
        "answer": "Lydia",
        "score": 20
      },
      {
        "answer": "Phoebe",
        "score": 47
      },
      {
        "answer": "Dorcas",
        "score": 58,
        "aliases": [
          "Tabitha"
        ]
      },
      {
        "answer": "Junia",
        "score": 83
      },
      {
        "answer": "Lois",
        "score": 61
      },
      {
        "answer": "Eunice",
        "score": 65
      },
      {
        "answer": "Sapphira",
        "score": 76
      },
      {
        "answer": "Damaris",
        "score": 88
      },
      {
        "answer": "Persis",
        "score": 94
      },
      {
        "answer": "Joanna",
        "score": 35
      },
      {
        "answer": "Salome",
        "score": 39
      },
      {
        "answer": "Herodias",
        "score": 43
      },
      {
        "answer": "Rhoda",
        "score": 79
      },
      {
        "answer": "Tryphena",
        "score": 91
      },
      {
        "answer": "Tryphosa",
        "score": 92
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
        "score": 3
      },
      {
        "answer": "Ararat",
        "score": 9
      },
      {
        "answer": "Zion",
        "score": 5
      },
      {
        "answer": "Carmel",
        "score": 14
      },
      {
        "answer": "Horeb",
        "score": 28
      },
      {
        "answer": "Moriah",
        "score": 31
      },
      {
        "answer": "Nebo",
        "score": 38
      },
      {
        "answer": "Hermon",
        "score": 43
      },
      {
        "answer": "Ebal",
        "score": 69
      },
      {
        "answer": "Gerizim",
        "score": 74
      },
      {
        "answer": "Gilboa",
        "score": 83
      },
      {
        "answer": "Seir",
        "score": 91
      },
      {
        "answer": "Tabor",
        "score": 21
      },
      {
        "answer": "Olivet",
        "score": 25
      }
    ]
  },
  {
    "id": "dreams",
    "category": "BIBLICAL KNOWLEDGE",
    "prompt": "Name someone who interpreted a dream in the Bible.",
    "answers": [
      {
        "answer": "Joseph",
        "score": 3
      },
      {
        "answer": "Daniel",
        "score": 5
      }
    ]
  },
  {
    "id": "plagues",
    "category": "OLD TESTAMENT",
    "prompt": "Name one of the ten plagues of Egypt.",
    "answers": [
      {
        "answer": "Blood",
        "score": 3,
        "aliases": [
          "water turned to blood"
        ]
      },
      {
        "answer": "Frogs",
        "score": 5
      },
      {
        "answer": "Gnats",
        "score": 22,
        "aliases": [
          "lice"
        ]
      },
      {
        "answer": "Flies",
        "score": 12
      },
      {
        "answer": "Livestock disease",
        "score": 49,
        "aliases": [
          "pestilence on livestock"
        ]
      },
      {
        "answer": "Boils",
        "score": 18
      },
      {
        "answer": "Hail",
        "score": 9
      },
      {
        "answer": "Locusts",
        "score": 7
      },
      {
        "answer": "Darkness",
        "score": 4
      },
      {
        "answer": "Death of the firstborn",
        "score": 11,
        "aliases": [
          "firstborn"
        ]
      },
      {
        "answer": "Swarms of flies",
        "score": 28
      }
    ]
  },
  {
    "id": "creation-days",
    "category": "OLD TESTAMENT",
    "prompt": "Name something God created, according to Genesis 1.",
    "answers": [
      {
        "answer": "Light",
        "score": 2
      },
      {
        "answer": "Sky",
        "score": 4,
        "aliases": [
          "heavens",
          "firmament"
        ]
      },
      {
        "answer": "Land",
        "score": 7
      },
      {
        "answer": "Seas",
        "score": 8
      },
      {
        "answer": "Sun",
        "score": 3
      },
      {
        "answer": "Moon",
        "score": 3
      },
      {
        "answer": "Stars",
        "score": 5
      },
      {
        "answer": "Birds",
        "score": 6
      },
      {
        "answer": "Fish",
        "score": 6
      },
      {
        "answer": "Animals",
        "score": 4
      },
      {
        "answer": "Humans",
        "score": 2,
        "aliases": [
          "man",
          "people"
        ]
      },
      {
        "answer": "Vegetation",
        "score": 19,
        "aliases": [
          "plants",
          "grass",
          "trees"
        ]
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
        "score": 72
      },
      {
        "answer": "Gihon",
        "score": 61
      },
      {
        "answer": "Tigris",
        "score": 18
      },
      {
        "answer": "Euphrates",
        "score": 8
      }
    ]
  },
  {
    "id": "moses-family",
    "category": "OLD TESTAMENT",
    "prompt": "Name a member of Moses' family.",
    "answers": [
      {
        "answer": "Aaron",
        "score": 4
      },
      {
        "answer": "Miriam",
        "score": 8
      },
      {
        "answer": "Zipporah",
        "score": 35
      },
      {
        "answer": "Jochebed",
        "score": 72
      },
      {
        "answer": "Amram",
        "score": 61
      },
      {
        "answer": "Gershom",
        "score": 82
      },
      {
        "answer": "Eliezer",
        "score": 75
      }
    ]
  },
  {
    "id": "plagues-people",
    "category": "OLD TESTAMENT",
    "prompt": "Name someone involved in the Exodus story.",
    "answers": [
      {
        "answer": "Moses",
        "score": 2
      },
      {
        "answer": "Aaron",
        "score": 4
      },
      {
        "answer": "Pharaoh",
        "score": 3
      },
      {
        "answer": "Miriam",
        "score": 8
      },
      {
        "answer": "Joshua",
        "score": 7
      },
      {
        "answer": "Caleb",
        "score": 19
      },
      {
        "answer": "Jethro",
        "score": 43
      },
      {
        "answer": "Hur",
        "score": 61
      },
      {
        "answer": "Bezalel",
        "score": 82
      },
      {
        "answer": "Oholiab",
        "score": 94
      }
    ]
  },
  {
    "id": "miracles-jesus",
    "category": "NEW TESTAMENT",
    "prompt": "Name a miracle Jesus performed.",
    "answers": [
      {
        "answer": "Water into wine",
        "score": 8
      },
      {
        "answer": "Feeding the five thousand",
        "score": 3
      },
      {
        "answer": "Walking on water",
        "score": 4
      },
      {
        "answer": "Healing a blind man",
        "score": 5
      },
      {
        "answer": "Raising Lazarus",
        "score": 7
      },
      {
        "answer": "Calming the storm",
        "score": 6
      },
      {
        "answer": "Healing a leper",
        "score": 9
      },
      {
        "answer": "Healing the paralytic",
        "score": 21
      },
      {
        "answer": "Coin in the fish's mouth",
        "score": 72
      },
      {
        "answer": "Catching 153 fish",
        "score": 81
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
        "score": 3
      },
      {
        "answer": "Prodigal Son",
        "score": 2
      },
      {
        "answer": "Sower",
        "score": 5,
        "aliases": [
          "Parable of the Sower"
        ]
      },
      {
        "answer": "Mustard Seed",
        "score": 8
      },
      {
        "answer": "Lost Sheep",
        "score": 4
      },
      {
        "answer": "Ten Virgins",
        "score": 12
      },
      {
        "answer": "Talents",
        "score": 15
      },
      {
        "answer": "Rich Fool",
        "score": 27
      },
      {
        "answer": "Persistent Widow",
        "score": 39
      },
      {
        "answer": "Unforgiving Servant",
        "score": 44
      },
      {
        "answer": "Workers in the Vineyard",
        "score": 31
      },
      {
        "answer": "Hidden Treasure",
        "score": 22
      },
      {
        "answer": "Pearl of Great Price",
        "score": 28
      },
      {
        "answer": "Barren Fig Tree",
        "score": 61
      }
    ]
  },
  {
    "id": "armor-god",
    "category": "NEW TESTAMENT",
    "prompt": "Name a piece of the armor of God in Ephesians 6.",
    "answers": [
      {
        "answer": "Belt of truth",
        "score": 5
      },
      {
        "answer": "Breastplate of righteousness",
        "score": 8
      },
      {
        "answer": "Shoes of peace",
        "score": 14,
        "aliases": [
          "Gospel of peace"
        ]
      },
      {
        "answer": "Shield of faith",
        "score": 3
      },
      {
        "answer": "Helmet of salvation",
        "score": 4
      },
      {
        "answer": "Sword of the Spirit",
        "score": 6
      }
    ]
  },
  {
    "id": "fruits-spirit",
    "category": "NEW TESTAMENT",
    "prompt": "Name a fruit of the Spirit in Galatians 5.",
    "answers": [
      {
        "answer": "Love",
        "score": 2
      },
      {
        "answer": "Joy",
        "score": 3
      },
      {
        "answer": "Peace",
        "score": 4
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
        "score": 5
      },
      {
        "answer": "Goodness",
        "score": 8
      },
      {
        "answer": "Faithfulness",
        "score": 11
      },
      {
        "answer": "Gentleness",
        "score": 9
      },
      {
        "answer": "Self-control",
        "score": 13,
        "aliases": [
          "Temperance"
        ]
      }
    ]
  },
  {
    "id": "beatitudes",
    "category": "NEW TESTAMENT",
    "prompt": "Name a group described as blessed in the Beatitudes.",
    "answers": [
      {
        "answer": "Poor in spirit",
        "score": 8
      },
      {
        "answer": "Those who mourn",
        "score": 9
      },
      {
        "answer": "The meek",
        "score": 4
      },
      {
        "answer": "Those who hunger and thirst for righteousness",
        "score": 31
      },
      {
        "answer": "The merciful",
        "score": 12
      },
      {
        "answer": "Pure in heart",
        "score": 6
      },
      {
        "answer": "Peacemakers",
        "score": 5
      },
      {
        "answer": "Persecuted for righteousness",
        "score": 27
      }
    ]
  },
  {
    "id": "churches-revelation",
    "category": "NEW TESTAMENT",
    "prompt": "Name one of the seven churches in Revelation.",
    "answers": [
      {
        "answer": "Ephesus",
        "score": 5
      },
      {
        "answer": "Smyrna",
        "score": 22
      },
      {
        "answer": "Pergamum",
        "score": 47,
        "aliases": [
          "Pergamos"
        ]
      },
      {
        "answer": "Thyatira",
        "score": 58
      },
      {
        "answer": "Sardis",
        "score": 34
      },
      {
        "answer": "Philadelphia",
        "score": 8
      },
      {
        "answer": "Laodicea",
        "score": 16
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
        "score": 7
      },
      {
        "answer": "Silas",
        "score": 12
      },
      {
        "answer": "Timothy",
        "score": 5
      },
      {
        "answer": "Titus",
        "score": 14
      },
      {
        "answer": "Luke",
        "score": 3
      },
      {
        "answer": "Mark",
        "score": 4,
        "aliases": [
          "John Mark"
        ]
      },
      {
        "answer": "Priscilla",
        "score": 19
      },
      {
        "answer": "Aquila",
        "score": 22
      },
      {
        "answer": "Tychicus",
        "score": 74
      },
      {
        "answer": "Aristarchus",
        "score": 81
      },
      {
        "answer": "Epaphroditus",
        "score": 91
      },
      {
        "answer": "Onesimus",
        "score": 67
      },
      {
        "answer": "Sopater",
        "score": 86
      },
      {
        "answer": "Gaius",
        "score": 29
      },
      {
        "answer": "Erastus",
        "score": 77
      }
    ]
  },
  {
    "id": "judah-tribes",
    "category": "OLD TESTAMENT",
    "prompt": "Name one of the twelve tribes of Israel.",
    "answers": [
      {
        "answer": "Judah",
        "score": 2
      },
      {
        "answer": "Reuben",
        "score": 7
      },
      {
        "answer": "Levi",
        "score": 8
      },
      {
        "answer": "Benjamin",
        "score": 5
      },
      {
        "answer": "Joseph",
        "score": 3
      },
      {
        "answer": "Dan",
        "score": 18
      },
      {
        "answer": "Naphtali",
        "score": 37
      },
      {
        "answer": "Gad",
        "score": 23
      },
      {
        "answer": "Asher",
        "score": 15
      },
      {
        "answer": "Issachar",
        "score": 31
      },
      {
        "answer": "Zebulun",
        "score": 68
      },
      {
        "answer": "Simeon",
        "score": 12
      },
      {
        "answer": "Ephraim",
        "score": 16
      },
      {
        "answer": "Manasseh",
        "score": 14
      }
    ]
  },
  {
    "id": "ark-animals",
    "category": "OLD TESTAMENT",
    "prompt": "Name an animal mentioned in the story of Noah's ark.",
    "answers": [
      {
        "answer": "Dove",
        "score": 3
      },
      {
        "answer": "Raven",
        "score": 8
      },
      {
        "answer": "Lion",
        "score": 5
      },
      {
        "answer": "Elephant",
        "score": 17
      },
      {
        "answer": "Giraffe",
        "score": 19
      },
      {
        "answer": "Ox",
        "score": 21
      },
      {
        "answer": "Horse",
        "score": 12
      },
      {
        "answer": "Camel",
        "score": 11
      },
      {
        "answer": "Goat",
        "score": 14
      },
      {
        "answer": "Sheep",
        "score": 6
      },
      {
        "answer": "Cattle",
        "score": 9
      },
      {
        "answer": "Bird",
        "score": 2
      }
    ]
  },
  {
    "id": "bible-women-judges",
    "category": "OLD TESTAMENT",
    "prompt": "Name a woman who played a leadership role in Israel.",
    "answers": [
      {
        "answer": "Deborah",
        "score": 3
      },
      {
        "answer": "Miriam",
        "score": 8
      },
      {
        "answer": "Huldah",
        "score": 38
      },
      {
        "answer": "Esther",
        "score": 2
      },
      {
        "answer": "Abigail",
        "score": 15
      },
      {
        "answer": "Jael",
        "score": 27
      },
      {
        "answer": "Athaliah",
        "score": 71
      },
      {
        "answer": "Shiphrah",
        "score": 83
      },
      {
        "answer": "Puah",
        "score": 89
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
        "score": 3
      },
      {
        "answer": "Jeremiah",
        "score": 5
      },
      {
        "answer": "Ezekiel",
        "score": 8
      },
      {
        "answer": "Daniel",
        "score": 2
      },
      {
        "answer": "Lamentations",
        "score": 23
      }
    ]
  },
  {
    "id": "gospels",
    "category": "NEW TESTAMENT",
    "prompt": "Name one of the four Gospels.",
    "answers": [
      {
        "answer": "Matthew",
        "score": 3
      },
      {
        "answer": "Mark",
        "score": 2
      },
      {
        "answer": "Luke",
        "score": 2
      },
      {
        "answer": "John",
        "score": 2
      }
    ]
  },
  {
    "id": "nativity",
    "category": "NEW TESTAMENT",
    "prompt": "Name someone present in the Nativity narratives.",
    "answers": [
      {
        "answer": "Mary",
        "score": 2
      },
      {
        "answer": "Joseph",
        "score": 3
      },
      {
        "answer": "Jesus",
        "score": 1
      },
      {
        "answer": "Elizabeth",
        "score": 18
      },
      {
        "answer": "Zechariah",
        "score": 23
      },
      {
        "answer": "Simeon",
        "score": 32
      },
      {
        "answer": "Anna",
        "score": 28
      },
      {
        "answer": "Herod",
        "score": 8
      },
      {
        "answer": "Gabriel",
        "score": 5
      },
      {
        "answer": "The shepherds",
        "score": 4,
        "aliases": [
          "shepherds"
        ]
      },
      {
        "answer": "The Magi",
        "score": 7,
        "aliases": [
          "wise men",
          "magi"
        ]
      }
    ]
  },
  {
    "id": "exile",
    "category": "OLD TESTAMENT",
    "prompt": "Name someone associated with the Babylonian exile.",
    "answers": [
      {
        "answer": "Daniel",
        "score": 2
      },
      {
        "answer": "Shadrach",
        "score": 23
      },
      {
        "answer": "Meshach",
        "score": 24
      },
      {
        "answer": "Abednego",
        "score": 25
      },
      {
        "answer": "Ezekiel",
        "score": 5
      },
      {
        "answer": "Jehoiachin",
        "score": 42
      },
      {
        "answer": "Zedekiah",
        "score": 17
      },
      {
        "answer": "Jeremiah",
        "score": 8
      },
      {
        "answer": "Baruch",
        "score": 58
      }
    ]
  },
  {
    "id": "biblical-occupations",
    "category": "BIBLICAL KNOWLEDGE",
    "prompt": "Name an occupation held by someone in the Bible.",
    "answers": [
      {
        "answer": "Shepherd",
        "score": 2
      },
      {
        "answer": "Fisherman",
        "score": 3
      },
      {
        "answer": "Tax collector",
        "score": 5
      },
      {
        "answer": "Tentmaker",
        "score": 18
      },
      {
        "answer": "Carpenter",
        "score": 4
      },
      {
        "answer": "Physician",
        "score": 11
      },
      {
        "answer": "Scribe",
        "score": 8
      },
      {
        "answer": "Cupbearer",
        "score": 22
      },
      {
        "answer": "Potter",
        "score": 16
      },
      {
        "answer": "Linen worker",
        "score": 54
      },
      {
        "answer": "Perfumer",
        "score": 39
      }
    ]
  },
  {
    "id": "bible-objects",
    "category": "BIBLICAL KNOWLEDGE",
    "prompt": "Name an object mentioned in a Bible story.",
    "answers": [
      {
        "answer": "Sling",
        "score": 3
      },
      {
        "answer": "Staff",
        "score": 2
      },
      {
        "answer": "Ark",
        "score": 4
      },
      {
        "answer": "Lampstand",
        "score": 14
      },
      {
        "answer": "Trumpet",
        "score": 5
      },
      {
        "answer": "Manna",
        "score": 8
      },
      {
        "answer": "Alabaster jar",
        "score": 27
      },
      {
        "answer": "Urim and Thummim",
        "score": 83
      },
      {
        "answer": "Ephod",
        "score": 59
      },
      {
        "answer": "Slingstone",
        "score": 31
      },
      {
        "answer": "Scroll",
        "score": 6
      },
      {
        "answer": "censer",
        "score": 65
      }
    ]
  },
  {
    "id": "bible-feasts",
    "category": "OLD TESTAMENT",
    "prompt": "Name a feast or festival in the Bible.",
    "answers": [
      {
        "answer": "Passover",
        "score": 2
      },
      {
        "answer": "Unleavened Bread",
        "score": 7
      },
      {
        "answer": "Weeks",
        "score": 21,
        "aliases": [
          "Feast of Weeks",
          "Shavuot"
        ]
      },
      {
        "answer": "Firstfruits",
        "score": 18
      },
      {
        "answer": "Trumpets",
        "score": 16,
        "aliases": [
          "Feast of Trumpets"
        ]
      },
      {
        "answer": "Day of Atonement",
        "score": 5
      },
      {
        "answer": "Tabernacles",
        "score": 8,
        "aliases": [
          "Feast of Tabernacles",
          "Booths"
        ]
      },
      {
        "answer": "Purim",
        "score": 14
      },
      {
        "answer": "Dedication",
        "score": 22,
        "aliases": [
          "Feast of Dedication",
          "Hanukkah"
        ]
      }
    ]
  },
  {
    "id": "biblical-seas",
    "category": "BIBLICAL GEOGRAPHY",
    "prompt": "Name a sea mentioned in the Bible.",
    "answers": [
      {
        "answer": "Red Sea",
        "score": 2
      },
      {
        "answer": "Dead Sea",
        "score": 3
      },
      {
        "answer": "Sea of Galilee",
        "score": 5
      },
      {
        "answer": "Mediterranean Sea",
        "score": 9
      },
      {
        "answer": "Great Sea",
        "score": 14
      },
      {
        "answer": "Sea of Chinnereth",
        "score": 51
      },
      {
        "answer": "Salt Sea",
        "score": 28
      }
    ]
  },
  {
    "id": "acts-people",
    "category": "NEW TESTAMENT",
    "prompt": "Name someone mentioned in the Book of Acts.",
    "answers": [
      {
        "answer": "Peter",
        "score": 2
      },
      {
        "answer": "John",
        "score": 3
      },
      {
        "answer": "Stephen",
        "score": 7
      },
      {
        "answer": "Philip",
        "score": 8
      },
      {
        "answer": "Barnabas",
        "score": 12
      },
      {
        "answer": "Paul",
        "score": 2
      },
      {
        "answer": "Ananias",
        "score": 18
      },
      {
        "answer": "Cornelius",
        "score": 27
      },
      {
        "answer": "Apollos",
        "score": 31
      },
      {
        "answer": "Gamaliel",
        "score": 44
      },
      {
        "answer": "Eutychus",
        "score": 73
      },
      {
        "answer": "Sergius Paulus",
        "score": 82
      },
      {
        "answer": "Lydia",
        "score": 16
      },
      {
        "answer": "Priscilla",
        "score": 22
      },
      {
        "answer": "Simon the Tanner",
        "score": 68
      }
    ]
  }
];
