window.AITutor = (() => {
  const PHRASE_TRANSLATIONS = [
    { uz: "salom", en: "Hello! / Hi!", note: "Salomlashish uchun ishlatiladi." },
    { uz: "rahmat", en: "Thank you!", note: "Minnatdorchilik bildirish." },
    { uz: "men choy ichishni xohlayman", en: "I want to drink tea.", note: "I want = Men xohlayman, drink = ichmoq, tea = choy." },
    { uz: "men suv xohlayman", en: "I want water, please.", note: "Muloyim so'rash uchun oxiriga 'please' qo'shing." },
    { uz: "mening ismim", en: "My name is ...", note: "Masalan: My name is Aziz." },
    { uz: "qancha bo'ladi", en: "How much is it?", note: "Do'kon yoki kafeda narx so'rash." },
    { uz: "men talabaman", en: "I am a student.", note: "'I' bilan 'am' bog'lovchisi ishlatiladi." },
    { uz: "men o'zbekistondanman", en: "I am from Uzbekistan.", note: "Qayerdan ekaningizni aytish." },
    { uz: "yaxshi", en: "Good / Great!", note: "Hol-ahvol so'ralganda: 'I am good, thank you!'" },
    { uz: "xayr", en: "Goodbye! / Bye!", note: "Xayrlashish uchun." }
  ];

  const GRAMMAR_RULES = [
    {
      regex: /\bi\s+is\b/i,
      fix: (t) => t.replace(/\bi\s+is\b/gi, "I am"),
      explain: "'I' (Men) so'zidan keyin hech qachon 'is' kelmaydi — har doim 'I am' ishlatiladi."
    },
    {
      regex: /\bi\s+are\b/i,
      fix: (t) => t.replace(/\bi\s+are\b/gi, "I am"),
      explain: "'I' bilan 'are' emas, 'I am' ishlatiladi."
    },
    {
      regex: /\b(he|she)\s+am\b/i,
      fix: (t) => t.replace(/\b(he|she)\s+am\b/gi, "$1 is"),
      explain: "'He' yoki 'She' bilan har doim 'is' keladi."
    },
    {
      regex: /\b(he|she)\s+are\b/i,
      fix: (t) => t.replace(/\b(he|she)\s+are\b/gi, "$1 is"),
      explain: "'He' va 'She' birlikda bo'lgani uchun 'is' ishlatiladi."
    },
    {
      regex: /\byou\s+(is|am)\b/i,
      fix: (t) => t.replace(/\byou\s+(is|am)\b/gi, "You are"),
      explain: "'You' (Sen/Siz) bilan har doim 'are' keladi."
    },
    {
      regex: /\bi\s+am\s+(like|want|go|eat|drink|speak|read)\b/i,
      fix: (t) => t.replace(/\bi\s+am\s+(like|want|go|eat|drink|speak|read)\b/gi, "I $1"),
      explain: "Harakat fe'llari ('like, want, go...') oldidan 'am' qo'yilmaydi. To'g'risi: 'I like...', 'I want...'."
    },
    {
      regex: /\bi\s+(likes|wants|goes|eats|drinks)\b/i,
      fix: (t) => {
        const baseMap = {
          likes: "like",
          wants: "want",
          goes: "go",
          eats: "eat",
          drinks: "drink"
        };
        return t.replace(/\bi\s+(likes|wants|goes|eats|drinks)\b/gi, (_, v) => {
          return "I " + (baseMap[v.toLowerCase()] || v.toLowerCase());
        });
      },
      explain: "'I' bilan fe'l oxiriga '-s' qo'shilmaydi ('I like', 'I want'). '-s' faqat 'He/She/It' bilan qo'shiladi."
    }
  ];

  function checkGrammar(text) {
    let corrected = text.trim();
    const notes = [];

    for (const rule of GRAMMAR_RULES) {
      if (rule.regex.test(corrected)) {
        corrected = rule.fix(corrected);
        notes.push(rule.explain);
      }
    }

    return {
      hasIssues: notes.length > 0,
      corrected,
      notes
    };
  }

  function findTranslation(query) {
    const clean = query.toLowerCase().trim();
    for (const item of PHRASE_TRANSLATIONS) {
      if (clean.includes(item.uz)) {
        return item;
      }
    }

    // Check vocabulary words
    const vocab = window.APP_DATA?.vocabulary || [];
    for (const v of vocab) {
      if (clean.includes(v.uz.toLowerCase()) || clean.includes(v.en.toLowerCase())) {
        return {
          uz: v.uz,
          en: v.en,
          note: `Talaffuzi: ${v.pron}. Misol gap: "${v.example}"`
        };
      }
    }
    return null;
  }

  function getScenarioGreeting(scenario) {
    switch (scenario) {
      case "intro":
        return {
          text: "Hello! Let's practice introductions. 👋\nMy name is Nova. What is your name?\n\n(Salom! Tanishuvni mashq qilamiz. Mening ismim Nova. Ismingiz nima? Masalan: 'My name is ...' deb javob bering.)",
          speak: "Hello! My name is Nova. What is your name?"
        };
      case "cafe":
        return {
          text: "Welcome to Nova Café! ☕\nGood morning! Can I help you? What do you want: tea, coffee, or water?\n\n(Kafega xush kelibsiz! Masalan: 'I want coffee, please' deb yozing.)",
          speak: "Good morning! Can I help you? What do you want: tea, coffee, or water?"
        };
      case "shop":
        return {
          text: "Hello! Welcome to our shop! 🛍️\nWhat are you looking for today? (For example: 'I want a blue book' or 'How much is it?')",
          speak: "Hello! Welcome to our shop! What are you looking for today?"
        };
      case "grammar":
        return {
          text: "Salom! Menga inglizcha gap yozing — men undagi xatolarni tekshirib, o'zbek tilida tushuntirib beraman. ✅\nMasalan: 'I is a student' yoki 'I am like tea' deb yozib ko'ring.",
          speak: "Please write an English sentence, and I will check your grammar."
        };
      default:
        return {
          text: "Salom! Men Nova AI — sizning ingliz tili ustozingizman. 🤖\nMen bilan ingliz tilida oddiy gaplashishingiz, xatolarni tekshirtirishingiz yoki tarjima so'rashingiz mumkin.\n\nBoshlaymizmi? Hello! How are you today?",
          speak: "Hello! How are you today?"
        };
    }
  }

  function buildLocalReply(userText, scenario) {
    const trimmed = userText.trim();
    const lower = trimmed.toLowerCase();

    // 1. Explicit grammar check request
    if (lower.startsWith("tekshir:") || scenario === "grammar") {
      const target = trimmed.replace(/^tekshir:\s*/i, "");
      const result = checkGrammar(target);
      if (result.hasIssues) {
        return {
          text: `🔍 Tekshiruv natijasi:\n❌ Siz yozdingiz: "${target}"\n✅ To'g'ri variant: "${result.corrected}"\n\n💡 Izoh: ${result.notes.join(" ")}`,
          speak: result.corrected
        };
      }
      return {
        text: `✅ Ajoyib! "${target}" gapi boshlang'ich darajada to'g'ri ko'rinyapti!\nYana biror gap yozib sinab ko'ring.`,
        speak: target
      };
    }

    // 2. Explicit translation request
    if (lower.startsWith("tarjima qil:") || lower.includes("tarjima")) {
      const query = trimmed.replace(/^tarjima qil:\s*/i, "");
      const found = findTranslation(query);
      if (found) {
        return {
          text: `🔄 Tarjima:\n🇺🇿 "${found.uz}"\n🇬🇧 "${found.en}"\n\n💡 ${found.note}`,
          speak: found.en.split("/")[0].trim()
        };
      }
      return {
        text: `🔄 So'rovingiz bo'yicha maslahat: sodda gap tuzishda "I am ..." (Men ...man), "I want ..." (Men xohlayman), "I like ..." (Men yoqtiraman) qoliplaridan foydalaning.\nLug'atdagi so'zlardan birini yozsangiz, aniq tarjima va misol beraman!`,
        speak: "I want to learn English."
      };
    }

    // 3. Teach 3 new words
    if (lower.includes("yangi") && lower.includes("so'z")) {
      const vocab = window.APP_DATA?.vocabulary || [];
      const picks = [...vocab].sort(() => 0.5 - Math.random()).slice(0, 3);
      const listText = picks
        .map((w, i) => `${i + 1}. ${w.emoji} ${w.en} ${w.pron} — ${w.uz}\n   Misol: "${w.example}"`)
        .join("\n");
      return {
        text: `✨ Bugungi 3 ta yangi so'z:\n\n${listText}\n\nEndi ulardan bittasini ishlatib gap tuzib ko'ring!`,
        speak: picks.map((w) => w.en).join(". ")
      };
    }

    // 4. Ask a beginner question
    if (lower.includes("savol ber")) {
      const questions = [
        { en: "What is your name?", uz: "Ismingiz nima?" },
        { en: "Where are you from?", uz: "Qayerdansiz?" },
        { en: "Do you like tea or coffee?", uz: "Choyni yoqtirasizmi yoki qahvanimi?" },
        { en: "How old are you?", uz: "Yoshingiz nechada?" }
      ];
      const q = questions[Math.floor(Math.random() * questions.length)];
      return {
        text: `💬 Savol:\n🇬🇧 "${q.en}"\n🇺🇿 (${q.uz})\n\nInglizcha javob yozishga harakat qiling!`,
        speak: q.en
      };
    }

    // 5. Inline grammar check for user's English input
    const grammar = checkGrammar(trimmed);
    let grammarNote = "";
    if (grammar.hasIssues) {
      grammarNote = `\n\n📝 Kichik tuzatish:\n✅ "${grammar.corrected}"\n💡 ${grammar.notes[0]}`;
    }

    // 6. Conversational responses
    if (/\b(hello|hi|hey|good morning|salom)\b/i.test(lower)) {
      const replyEn = "Hello! Nice to meet you. How are you today?";
      return {
        text: `👋 ${replyEn}\n(Salom! Tanishganimdan xursandman. Bugun ahvolingiz qanday?)${grammarNote}`,
        speak: replyEn
      };
    }

    if (/\b(my name is|i am|i'm)\b/i.test(lower) && !/\b(fine|good|great|happy|from|student)\b/i.test(lower)) {
      const replyEn = "Nice to meet you! Where are you from?";
      return {
        text: `😊 ${replyEn}\n(Tanishganimdan xursandman! Qayerdansiz? "I am from Uzbekistan" deb javob berishingiz mumkin.)${grammarNote}`,
        speak: replyEn
      };
    }

    if (/\b(uzbekistan|tashkent|samarkand|from)\b/i.test(lower)) {
      const replyEn = "Uzbekistan is a wonderful country! Do you like tea or coffee?";
      return {
        text: `🇺🇿 ${replyEn}\n(O'zbekiston ajoyib yurt! Choyni yoqtirasizmi yoki qahvanimi?)${grammarNote}`,
        speak: replyEn
      };
    }

    if (/\b(fine|good|great|happy|ok)\b/i.test(lower)) {
      const replyEn = "I am glad to hear that! What do you like to do every day?";
      return {
        text: `🌟 ${replyEn}\n(Buni eshitganimdan xursandman! Har kuni nima qilishni yoqtirasiz? Masalan: "I like reading books".)${grammarNote}`,
        speak: replyEn
      };
    }

    if (/\b(tea|coffee|water|bread|apple|juice)\b/i.test(lower)) {
      const replyEn = "Great choice! Here you are. Anything else?";
      return {
        text: `☕ ${replyEn}\n(Ajoyib tanlov! Marhamat. Yana biror narsa kerakmi?)${grammarNote}`,
        speak: replyEn
      };
    }

    if (/\b(how much|price|dollar)\b/i.test(lower)) {
      const replyEn = "It is five dollars. Would you like to buy it?";
      return {
        text: `💵 ${replyEn}\n(Besh dollar bo'ladi. Sotib olasizmi?)${grammarNote}`,
        speak: replyEn
      };
    }

    if (/\b(thank|thanks|rahmat)\b/i.test(lower)) {
      const replyEn = "You are very welcome! Keep practicing!";
      return {
        text: `🙏 ${replyEn}\n(Arzimaydi! Mashq qilishda davom eting!)${grammarNote}`,
        speak: replyEn
      };
    }

    // Fallback check against vocabulary
    const vocabMatch = findTranslation(trimmed);
    if (vocabMatch) {
      return {
        text: `👍 Zo'r! Siz "${vocabMatch.en}" (${vocabMatch.uz}) so'zini ishlatdingiz.\n💡 ${vocabMatch.note}${grammarNote}`,
        speak: grammar.hasIssues ? grammar.corrected : vocabMatch.en
      };
    }

    const fallbackEn = "Good job! Tell me more about yourself. For example: I like English.";
    return {
      text: `👏 Harakat qilganingiz zo'r! ${grammarNote || "\nMaslahat: 'My name is...', 'I am from...', 'I like...' kabi qisqa gaplar yozib ko'ring."}\n\n🇬🇧 ${fallbackEn}`,
      speak: grammar.hasIssues ? grammar.corrected : fallbackEn
    };
  }

  async function askOpenAI(apiKey, history, scenario) {
    const systemPrompt =
      `You are Nova AI, a friendly English tutor for Uzbek beginners (A0-A1 level). ` +
      `Current scenario: ${scenario}. ` +
      `Keep English sentences very short and simple (A0-A1). Always provide brief helpful explanations or translations in Uzbek, and gently correct grammar mistakes if the user makes any.`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: systemPrompt }, ...history.slice(-8)],
        temperature: 0.6
      })
    });

    if (!response.ok) {
      throw new Error("API xatosi: " + response.status);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error("Bo'sh javob");

    // Extract first English-looking line for TTS if possible
    const englishLine =
      reply
        .split("\n")
        .find((line) => /[a-zA-Z]{3,}/.test(line) && !/salom|uzbek|tarjima|izoh/i.test(line)) ||
      reply;

    return { text: reply, speak: englishLine };
  }

  async function reply(userText, scenario, apiKey, history) {
    if (apiKey) {
      try {
        return await askOpenAI(apiKey, history, scenario);
      } catch (err) {
        const local = buildLocalReply(userText, scenario);
        return {
          text: `${local.text}\n\n⚠️ (Tashqi API ulanmadi: ${err.message}. Ichki AI ustoz javob berdi.)`,
          speak: local.speak
        };
      }
    }
    return buildLocalReply(userText, scenario);
  }

  return {
    getScenarioGreeting,
    reply
  };
})();
