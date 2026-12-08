window.APP_DATA = {
  alphabet: [
    { letter: "A a", pron: "[ey]", word: "Apple", uz: "Olma", emoji: "🍎" },
    { letter: "B b", pron: "[bi]", word: "Book", uz: "Kitob", emoji: "📘" },
    { letter: "C c", pron: "[si]", word: "Cat", uz: "Mushuk", emoji: "🐱" },
    { letter: "D d", pron: "[di]", word: "Dog", uz: "Kuchuk", emoji: "🐶" },
    { letter: "E e", pron: "[i]", word: "Egg", uz: "Tuxum", emoji: "🥚" },
    { letter: "F f", pron: "[ef]", word: "Fish", uz: "Baliq", emoji: "🐟" },
    { letter: "G g", pron: "[ji]", word: "Green", uz: "Yashil", emoji: "💚" },
    { letter: "H h", pron: "[eych]", word: "House", uz: "Uy", emoji: "🏠" },
    { letter: "I i", pron: "[ay]", word: "Ice", uz: "Muz", emoji: "🧊" },
    { letter: "J j", pron: "[jey]", word: "Juice", uz: "Sharbat", emoji: "🧃" },
    { letter: "K k", pron: "[key]", word: "Key", uz: "Kalit", emoji: "🔑" },
    { letter: "L l", pron: "[el]", word: "Lemon", uz: "Limon", emoji: "🍋" },
    { letter: "M m", pron: "[em]", word: "Moon", uz: "Oy", emoji: "🌙" },
    { letter: "N n", pron: "[en]", word: "Nose", uz: "Burun", emoji: "👃" },
    { letter: "O o", pron: "[ou]", word: "Orange", uz: "Apelsin", emoji: "🍊" },
    { letter: "P p", pron: "[pi]", word: "Pen", uz: "Ruchka", emoji: "🖊️" },
    { letter: "Q q", pron: "[kyu]", word: "Queen", uz: "Qirolicha", emoji: "👑" },
    { letter: "R r", pron: "[ar]", word: "Red", uz: "Qizil", emoji: "❤️" },
    { letter: "S s", pron: "[es]", word: "Sun", uz: "Quyosh", emoji: "☀️" },
    { letter: "T t", pron: "[ti]", word: "Tea", uz: "Choy", emoji: "🍵" },
    { letter: "U u", pron: "[yu]", word: "Umbrella", uz: "Soyabon", emoji: "☂️" },
    { letter: "V v", pron: "[vi]", word: "Van", uz: "Furgon", emoji: "🚐" },
    { letter: "W w", pron: "[dabl-yu]", word: "Water", uz: "Suv", emoji: "💧" },
    { letter: "X x", pron: "[eks]", word: "Box", uz: "Quti", emoji: "📦" },
    { letter: "Y y", pron: "[uay]", word: "Yellow", uz: "Sariq", emoji: "💛" },
    { letter: "Z z", pron: "[zi / zed]", word: "Zebra", uz: "Zebra", emoji: "🦓" }
  ],

  phonics: [
    { combo: "sh", sound: "[sh]", example: "Shop", uz: "Do'kon", tip: "O'zbekchadagi 'sh' kabi o'qiladi." },
    { combo: "ch", sound: "[ch]", example: "Chair", uz: "Stul", tip: "O'zbekchadagi 'ch' kabi o'qiladi." },
    { combo: "th", sound: "[z/s yumshoq]", example: "Thank you", uz: "Rahmat", tip: "Til uchini tishlar orasiga qo'yib talaffuz qilinadi." },
    { combo: "ph", sound: "[f]", example: "Phone", uz: "Telefon", tip: "'f' tovushini beradi." },
    { combo: "ee", sound: "[i:] cho'ziq", example: "Coffee", uz: "Qahva", tip: "Cho'ziq 'i' bo'lib o'qiladi." },
    { combo: "oo", sound: "[u:] / [u]", example: "Book / Moon", uz: "Kitob / Oy", tip: "Odatda 'u' tovushini beradi." },
    { combo: "tion", sound: "[shn]", example: "Station", uz: "Bekat", tip: "So'z oxirida 'shn' deb o'qiladi." },
    { combo: "ck", sound: "[k]", example: "Black", uz: "Qora", tip: "Bitta qisqa 'k' tovushini beradi." }
  ],

  lessons: [
    {
      id: "lesson-1",
      level: "1-dars",
      title: "Salomlashish va 'I am / You are'",
      summary: "O'zingizni tanishtirish va eng asosiy 'to be' fe'lini ishlatish.",
      ruleTitle: "Sodda qoida: Men = I am, Sen = You are",
      ruleText:
        "Ingliz tilida 'Men talabaman' deyish uchun 'I student' deyilmaydi. Albatta bog'lovchi so'z kerak: 'I am a student'. 'I' bilan har doim 'am', 'You' bilan 'are', 'He/She/It' bilan 'is' ishlatiladi.",
      examples: [
        { en: "Hello! My name is Ali.", uz: "Salom! Mening ismim Ali." },
        { en: "I am a student.", uz: "Men talabaman." },
        { en: "You are my friend.", uz: "Sen mening do'stimsan." },
        { en: "Nice to meet you!", uz: "Tanishganimdan xursandman!" }
      ],
      builder: {
        promptUz: "Gapni yig'ing: 'Men talabaman'",
        words: ["student", "am", "a", "I", "is"],
        answer: ["I", "am", "a", "student"]
      },
      quiz: [
        {
          question: "'I ___ happy.' bo'sh joyga qaysi so'z mos keladi?",
          options: ["am", "is", "are", "be"],
          correct: 0
        },
        {
          question: "'Tanishganimdan xursandman' ingliz tilida qanday bo'ladi?",
          options: ["Good bye", "Nice to meet you", "How much is it", "Excuse me"],
          correct: 1
        }
      ]
    },
    {
      id: "lesson-2",
      level: "2-dars",
      title: "Oila va 'He / She is'",
      summary: "Oila a'zolari haqida gapirish va egalik olmoshlari (my, your).",
      ruleTitle: "Sodda qoida: U (o'g'il) = He is, U (qiz) = She is",
      ruleText:
        "Erkak kishi uchun 'He', ayol kishi uchun 'She' ishlatiladi. Ikkalasi bilan ham 'is' keladi. 'Mening' deyish uchun 'my', 'Sening' deyish uchun 'your' so'zini qo'shamiz.",
      examples: [
        { en: "She is my mother.", uz: "U mening onam." },
        { en: "He is my brother.", uz: "U mening akam / ukam." },
        { en: "My family is big.", uz: "Mening oilam katta." },
        { en: "What is your name?", uz: "Sening isming nima?" }
      ],
      builder: {
        promptUz: "Gapni yig'ing: 'U mening onam'",
        words: ["mother", "is", "my", "She", "are"],
        answer: ["She", "is", "my", "mother"]
      },
      quiz: [
        {
          question: "'He ___ my father.' gapini to'ldiring.",
          options: ["am", "are", "is", "have"],
          correct: 2
        },
        {
          question: "'Mening akam' tarjimasini toping.",
          options: ["Your sister", "My brother", "His mother", "My friend"],
          correct: 1
        }
      ]
    },
    {
      id: "lesson-3",
      level: "3-dars",
      title: "Buyumlar, ranglar va 'I have'",
      summary: "'Menda ... bor' (I have) va 'Bu ...' (This is) iboralarini o'rganish.",
      ruleTitle: "Sodda qoida: Menda bor = I have",
      ruleText:
        "Biror narsangiz borligini aytish uchun 'I have ...' deysiz. Masalan: 'I have a red car' (Menda qizil mashina bor). Ingliz tilida rang har doim otdan oldin keladi: 'red car', 'blue book'.",
      examples: [
        { en: "This is a book.", uz: "Bu kitob." },
        { en: "I have a blue pen.", uz: "Menda ko'k ruchka bor." },
        { en: "I have two apples.", uz: "Menda ikkita olma bor." },
        { en: "The tea is hot.", uz: "Choy issiq." }
      ],
      builder: {
        promptUz: "Gapni yig'ing: 'Menda ko'k kitob bor'",
        words: ["book", "have", "blue", "a", "I"],
        answer: ["I", "have", "a", "blue", "book"]
      },
      quiz: [
        {
          question: "'Qizil olma' inglizchada qanday to'g'ri yoziladi?",
          options: ["apple red", "red apple", "is red apple", "apple a red"],
          correct: 1
        },
        {
          question: "'Menda telefon bor' qaysi javobda to'g'ri?",
          options: ["I am a phone", "I have a phone", "You is a phone", "This phone me"],
          correct: 1
        }
      ]
    },
    {
      id: "lesson-4",
      level: "4-dars",
      title: "Kundalik fe'llar (Like, Want, Go)",
      summary: "Nimani yoqtirishingiz, xohlashingiz va qayerga borishingizni aytish.",
      ruleTitle: "Sodda qoida: Men yoqtiraman = I like, Men xohlayman = I want",
      ruleText:
        "Harakatlarni aytishda 'I' dan keyin to'g'ridan-to'g'ri fe'l qo'yiladi (bu yerda 'am' kerak emas!). Masalan: 'I like coffee' (Men qahvani yoqtiraman), 'I go to school' (Men maktabga boraman).",
      examples: [
        { en: "I like green tea.", uz: "Men ko'k choyni yoqtiraman." },
        { en: "I want water, please.", uz: "Mengа suv kerak / suv xohlayman, iltimos." },
        { en: "I go to work every day.", uz: "Men har kuni ishga boraman." },
        { en: "Do you speak English?", uz: "Siz inglizcha gapirasizmi?" }
      ],
      builder: {
        promptUz: "Gapni yig'ing: 'Men qahvani yoqtiraman'",
        words: ["coffee", "am", "like", "I", "to"],
        answer: ["I", "like", "coffee"]
      },
      quiz: [
        {
          question: "Qaysi gap grammatik jihatdan TO'G'RI?",
          options: ["I am like apples", "I like apples", "I likes apple", "Like I apples"],
          correct: 1
        },
        {
          question: "'Men suv xohlayman' tarjimasini toping.",
          options: ["I want water", "I go water", "I am water", "I have tea"],
          correct: 0
        }
      ]
    }
  ],

  dialogs: [
    {
      id: "dlg-intro",
      title: "1. Tanishuv",
      situation: "Yangi inson bilan birinchi marta ko'rishganda",
      lines: [
        { speaker: "A", name: "Sarah", en: "Hello! My name is Sarah. What is your name?", uz: "Salom! Mening ismim Sara. Sizning ismingiz nima?" },
        { speaker: "B", name: "Aziz", en: "Hi Sarah! I am Aziz. Nice to meet you.", uz: "Salom Sara! Men Azizman. Tanishganimdan xursandman." },
        { speaker: "A", name: "Sarah", en: "Nice to meet you too! Where are you from?", uz: "Men ham xursandman! Qayerdansiz?" },
        { speaker: "B", name: "Aziz", en: "I am from Uzbekistan. And you?", uz: "Men O'zbekistondanman. O'zingiz-chi?" },
        { speaker: "A", name: "Sarah", en: "I am from London. How are you today?", uz: "Men Londondanman. Bugun ahvolingiz qanday?" },
        { speaker: "B", name: "Aziz", en: "I am great, thank you!", uz: "Ajoyib, rahmat!" }
      ],
      practice: {
        prompt: "Sizga 'Where are you from?' deb savol berildi. Qaysi javob to'g'ri?",
        options: [
          "I am from Uzbekistan.",
          "My name is tea.",
          "It is five dollars."
        ],
        correct: 0
      }
    },
    {
      id: "dlg-cafe",
      title: "2. Kafeda buyurtma",
      situation: "Kafeda choy, qahva va yegulik buyurtma qilish",
      lines: [
        { speaker: "A", name: "Waiter", en: "Good morning! Can I help you?", uz: "Xayrli tong! Sizga yordam bera olamanmi?" },
        { speaker: "B", name: "Client", en: "Good morning. One coffee and one croissant, please.", uz: "Xayrli tong. Bitta qahva va bitta kruassan, iltimos." },
        { speaker: "A", name: "Waiter", en: "Hot or iced coffee?", uz: "Issiqmi yoki muzli qahvami?" },
        { speaker: "B", name: "Client", en: "Hot coffee, please. How much is it?", uz: "Issiq qahva, iltimos. Qancha bo'ladi?" },
        { speaker: "A", name: "Waiter", en: "It is five dollars.", uz: "Besh dollar bo'ladi." },
        { speaker: "B", name: "Client", en: "Here you are. Thank you!", uz: "Marhamat. Rahmat!" }
      ],
      practice: {
        prompt: "Ofitsiantga 'Qancha bo'ladi?' deb so'rash uchun nima deymiz?",
        options: [
          "Where is the bank?",
          "How much is it?",
          "What is your name?"
        ],
        correct: 1
      }
    },
    {
      id: "dlg-shop",
      title: "3. Do'konda xarid",
      situation: "Kiyim yoki mahsulot sotib olishda",
      lines: [
        { speaker: "A", name: "Seller", en: "Hello! What are you looking for?", uz: "Salom! Nima qidiryapsiz?" },
        { speaker: "B", name: "Buyer", en: "I want a blue shirt, please.", uz: "Menga ko'k ko'ylak kerak, iltimos." },
        { speaker: "A", name: "Seller", en: "What size do you need?", uz: "Qaysi o'lcham kerak?" },
        { speaker: "B", name: "Buyer", en: "Medium size. Can I try it on?", uz: "O'rtacha (M) o'lcham. Kiyib ko'rsam bo'ladimi?" },
        { speaker: "A", name: "Seller", en: "Yes, of course! The fitting room is over there.", uz: "Ha, albatta! Kiyib ko'rish xonasi ana u yerda." },
        { speaker: "B", name: "Buyer", en: "It looks great. I will take it.", uz: "Ajoyib ko'rinyapti. Buni olaman." }
      ],
      practice: {
        prompt: "'Buni olaman' iborasi qaysi?",
        options: [
          "I will take it.",
          "I am sorry.",
          "See you tomorrow."
        ],
        correct: 0
      }
    },
    {
      id: "dlg-directions",
      title: "4. Yo'l so'rash",
      situation: "Shaharda metro yoki bekatni topish",
      lines: [
        { speaker: "A", name: "Tourist", en: "Excuse me, where is the metro station?", uz: "Kechirasiz, metro bekati qayerda?" },
        { speaker: "B", name: "Local", en: "Go straight and turn left.", uz: "To'g'riga yuring va chapga buriling." },
        { speaker: "A", name: "Tourist", en: "Is it far from here?", uz: "Bu yerdan uzoqmi?" },
        { speaker: "B", name: "Local", en: "No, it is about five minutes on foot.", uz: "Yo'q, piyoda taxminan besh daqiqalik yo'l." },
        { speaker: "A", name: "Tourist", en: "Thank you very much!", uz: "Katta rahmat!" },
        { speaker: "B", name: "Local", en: "You are welcome!", uz: "Arzimaydi!" }
      ],
      practice: {
        prompt: "Rahmatga javoban 'Arzimaydi' qanday aytiladi?",
        options: [
          "Excuse me!",
          "You are welcome!",
          "Turn right!"
        ],
        correct: 1
      }
    },
    {
      id: "dlg-hotel",
      title: "5. Mehmonxonada",
      situation: "Xona band qilish va kalit olish",
      lines: [
        { speaker: "A", name: "Guest", en: "Hello, I have a reservation.", uz: "Salom, men oldindan xona band qilganman." },
        { speaker: "B", name: "Reception", en: "Welcome! May I see your passport?", uz: "Xush kelibsiz! Pasportingizni ko'rsam bo'ladimi?" },
        { speaker: "A", name: "Guest", en: "Yes, here it is. Does the room have Wi-Fi?", uz: "Ha, mana. Xonada Wi-Fi bormi?" },
        { speaker: "B", name: "Reception", en: "Yes, Wi-Fi is free. Here is your key.", uz: "Ha, Wi-Fi bepul. Mana kalitingiz." },
        { speaker: "A", name: "Guest", en: "Thank you. What time is breakfast?", uz: "Rahmat. Nonushta soat nechada?" },
        { speaker: "B", name: "Reception", en: "From seven to ten in the morning.", uz: "Ertalab soat yettidan o'ngacha." }
      ],
      practice: {
        prompt: "'Nonushta soat nechada?' savolini toping.",
        options: [
          "What time is breakfast?",
          "How old are you?",
          "Where is my bag?"
        ],
        correct: 0
      }
    }
  ],

  vocabulary: [
    // Salomlashish
    { id: "v1", cat: "Salomlashish", emoji: "👋", en: "Hello", pron: "[helou]", uz: "Salom", example: "Hello, how are you?" },
    { id: "v2", cat: "Salomlashish", emoji: "🙏", en: "Thank you", pron: "[senk yu]", uz: "Rahmat", example: "Thank you for your help." },
    { id: "v3", cat: "Salomlashish", emoji: "😊", en: "Please", pron: "[pli:z]", uz: "Iltimos / Marhamat", example: "Water, please." },
    { id: "v4", cat: "Salomlashish", emoji: "🙋", en: "Excuse me", pron: "[ikskyuz mi]", uz: "Kechirasiz (murojaat)", example: "Excuse me, where is the bank?" },
    { id: "v5", cat: "Salomlashish", emoji: "😔", en: "Sorry", pron: "[sori]", uz: "Uzr / Kechirasiz", example: "I am sorry, I am late." },
    { id: "v6", cat: "Salomlashish", emoji: "🤝", en: "Friend", pron: "[frend]", uz: "Do'st", example: "You are my good friend." },

    // Oila
    { id: "v7", cat: "Oila", emoji: "👩", en: "Mother", pron: "[mazer]", uz: "Ona", example: "My mother is kind." },
    { id: "v8", cat: "Oila", emoji: "👨", en: "Father", pron: "[fazer]", uz: "Ota", example: "My father works hard." },
    { id: "v9", cat: "Oila", emoji: "👦", en: "Brother", pron: "[brazer]", uz: "Aka / Uka", example: "I have one brother." },
    { id: "v10", cat: "Oila", emoji: "👧", en: "Sister", pron: "[sister]", uz: "Opa / Singil", example: "My sister likes tea." },
    { id: "v11", cat: "Oila", emoji: "👨‍👩‍👧‍👦", en: "Family", pron: "[femili]", uz: "Oila", example: "I love my family." },
    { id: "v12", cat: "Oila", emoji: "👶", en: "Child", pron: "[chayld]", uz: "Bola", example: "The child is happy." },

    // Ovqat va ichimliklar
    { id: "v13", cat: "Ovqat", emoji: "🍎", en: "Apple", pron: "[epl]", uz: "Olma", example: "I eat a red apple." },
    { id: "v14", cat: "Ovqat", emoji: "🍞", en: "Bread", pron: "[bred]", uz: "Non", example: "The bread is fresh." },
    { id: "v15", cat: "Ovqat", emoji: "💧", en: "Water", pron: "[uoter]", uz: "Suv", example: "I drink cold water." },
    { id: "v16", cat: "Ovqat", emoji: "🍵", en: "Tea", pron: "[ti:]", uz: "Choy", example: "I like green tea." },
    { id: "v17", cat: "Ovqat", emoji: "☕", en: "Coffee", pron: "[kofi]", uz: "Qahva", example: "One hot coffee, please." },
    { id: "v18", cat: "Ovqat", emoji: "🥛", en: "Milk", pron: "[milk]", uz: "Sut", example: "Milk is healthy." },

    // Ranglar va sonlar
    { id: "v19", cat: "Ranglar va sonlar", emoji: "🔴", en: "Red", pron: "[red]", uz: "Qizil", example: "I have a red bag." },
    { id: "v20", cat: "Ranglar va sonlar", emoji: "🔵", en: "Blue", pron: "[blu:]", uz: "Ko'k", example: "The sky is blue." },
    { id: "v21", cat: "Ranglar va sonlar", emoji: "🟢", en: "Green", pron: "[gri:n]", uz: "Yashil", example: "Green trees are nice." },
    { id: "v22", cat: "Ranglar va sonlar", emoji: "1️⃣", en: "One", pron: "[uan]", uz: "Bir", example: "One ticket, please." },
    { id: "v23", cat: "Ranglar va sonlar", emoji: "2️⃣", en: "Two", pron: "[tu:]", uz: "Ikki", example: "I have two books." },
    { id: "v24", cat: "Ranglar va sonlar", emoji: "5️⃣", en: "Five", pron: "[fayv]", uz: "Besh", example: "It is five dollars." },

    // Hayvonlar
    { id: "v25", cat: "Hayvonlar", emoji: "🐱", en: "Cat", pron: "[ket]", uz: "Mushuk", example: "The cat is small." },
    { id: "v26", cat: "Hayvonlar", emoji: "🐶", en: "Dog", pron: "[dog]", uz: "Kuchuk", example: "My dog is smart." },
    { id: "v27", cat: "Hayvonlar", emoji: "🐦", en: "Bird", pron: "[byord]", uz: "Qush", example: "The bird can fly." },
    { id: "v28", cat: "Hayvonlar", emoji: "🐴", en: "Horse", pron: "[hors]", uz: "Ot", example: "The horse runs fast." },

    // Kundalik buyumlar va fe'llar
    { id: "v29", cat: "Buyumlar va Fe'llar", emoji: "📘", en: "Book", pron: "[buk]", uz: "Kitob", example: "I read a book." },
    { id: "v30", cat: "Buyumlar va Fe'llar", emoji: "📱", en: "Phone", pron: "[foun]", uz: "Telefon", example: "This is my phone." },
    { id: "v31", cat: "Buyumlar va Fe'llar", emoji: "🏠", en: "House", pron: "[haus]", uz: "Uy", example: "Our house is warm." },
    { id: "v32", cat: "Buyumlar va Fe'llar", emoji: "🚗", en: "Car", pron: "[kar]", uz: "Mashina", example: "He has a new car." },
    { id: "v33", cat: "Buyumlar va Fe'llar", emoji: "❤️", en: "Like", pron: "[layk]", uz: "Yoqtirmoq", example: "I like English." },
    { id: "v34", cat: "Buyumlar va Fe'llar", emoji: "🚶", en: "Go", pron: "[gou]", uz: "Bormoq", example: "I go home now." },
    { id: "v35", cat: "Buyumlar va Fe'llar", emoji: "🗣️", en: "Speak", pron: "[spi:k]", uz: "Gapirmoq", example: "I speak Uzbek and English." },
    { id: "v36", cat: "Buyumlar va Fe'llar", emoji: "📖", en: "Read", pron: "[ri:d]", uz: "O'qimoq", example: "I read every day." }
  ]
};
