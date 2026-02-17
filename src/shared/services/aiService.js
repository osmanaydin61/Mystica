// src/shared/services/aiService.js
// ─── Merkezi AI Servisi ───
// Tüm Anthropic API çağrıları bu servis üzerinden yapılır.
// Vision (görüntü) desteği dahil.

const API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-20250514';
const MAX_TOKENS = 1500;

/**
 * Anthropic API'ye metin isteği gönderir
 */
export const callAI = async (systemPrompt, userPrompt) => {
  try {
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        messages: [
          { role: 'user', content: `${systemPrompt}\n\n${userPrompt}` },
        ],
      }),
    });
    if (!response.ok) throw new Error(`API Error: ${response.status}`);
    const data = await response.json();
    return data.content?.map((b) => b.text || '').join('\n') || 'Kozmik bağlantı kurulamadı...';
  } catch (error) {
    console.error('AI Service Error:', error);
    return 'Bağlantı hatası. Lütfen tekrar deneyin.';
  }
};

/**
 * Anthropic Vision API — Görüntü + metin gönderir
 * @param {string} base64Data - Base64 encoded image (data URL'den prefix kaldırılmış)
 * @param {string} mediaType - image/jpeg, image/png, image/webp, image/gif
 * @param {string} systemPrompt - Sistem prompt'u
 * @param {string} textPrompt - Görüntü ile birlikte gönderilecek metin
 */
export const callAIWithImage = async (base64Data, mediaType, systemPrompt, textPrompt) => {
  try {
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: mediaType,
                  data: base64Data,
                },
              },
              {
                type: 'text',
                text: `${systemPrompt}\n\n${textPrompt}`,
              },
            ],
          },
        ],
      }),
    });
    if (!response.ok) throw new Error(`API Error: ${response.status}`);
    const data = await response.json();
    return data.content?.map((b) => b.text || '').join('\n') || 'Kozmik bağlantı kurulamadı...';
  } catch (error) {
    console.error('AI Vision Error:', error);
    return 'Görüntü analizi sırasında hata oluştu. Lütfen tekrar deneyin.';
  }
};

// ─── Prompt Builders ───

export const prompts = {
  tarot: (cardNames, profileContext) =>
    callAI(
      'Sen mistik bir tarot falcısısın. Türkçe, etkileyici ve mistik bir dille yaz.',
      `Çekilen 3 kart: ${cardNames}. Geçmiş, Şimdi ve Gelecek pozisyonlarında yorumla.${profileContext}\nHer kart için 2-3 cümle, sonunda genel yorum ekle. Kişisel bilgiler varsa kişiye özel yap.`
    ),

  coffee: (symbols, profileContext) =>
    callAI(
      'Sen deneyimli bir Türk kahve falcısısın. Türkçe, sıcak ve samimi bir dille yaz.',
      `Fincanda görülen şekiller: "${symbols}".${profileContext}\nGeleneksel Türk kahve falı geleneğine uygun yorumla. Aşk, kariyer, sağlık ve genel şans hakkında yorum yap.`
    ),

  coffeeImage: (base64, mediaType, extraText, profileContext) =>
    callAIWithImage(
      base64,
      mediaType,
      `Sen 40 yıllık deneyime sahip usta bir Türk kahve falcısısın. Fincan fotoğrafını gerçek bir falcı gibi analiz et. Türkçe, sıcak, samimi ama aynı zamanda gizemli ve etkileyici bir dille yaz.

ÖNEMLİ KURALLAR:
- Fotoğrafta gördüğün gerçek şekilleri, lekeleri, izleri detaylıca tanımla
- "Fincanın sağ tarafında şunu görüyorum", "Dibinde şu şekil belirmiş" gibi somut, spesifik referanslar ver
- Her şekli geleneksel Türk kahve falı sembolizmine göre yorumla
- Uydurma! Sadece gerçekten gördüklerini yaz
- Kahve telvesinin yoğunluğu, akış yönü, dağılımı hakkında da yorum yap`,

      `Bu bir Türk kahve fincanı fotoğrafı. Lütfen detaylı fal yorumu yap.
${extraText ? `Kullanıcının ek notu: "${extraText}"` : ''}
${profileContext}

Şu başlıklarla ayrıntılı yorum yap:

☕ FINCAN ANALİZİ
- Fincanın genel görünümü, telve dağılımı, yoğunluk analizi
- Tespit ettiğin somut şekiller ve konumları (en az 5-6 şekil bul)

❤️ AŞK & İLİŞKİLER
- Aşk ile ilgili gördüğün semboller ve anlamları
- Yakın gelecekte aşk hayatında neler olacak

💼 KARİYER & PARA
- İş ve para ile ilgili semboller
- Finansal öngörüler

🏥 SAĞLIK & ENERJİ
- Sağlık ile ilgili ipuçları

🔮 GENEL KADER & YAKINDA OLACAKLAR
- Yakın gelecekte (1-3 ay) gerçekleşecek olaylar
- Dikkat edilmesi gereken günler veya durumlar
- Genel şans durumu

💡 TAVSİYELER
- Fincanın sana söylediği en önemli mesaj
- Yapılması ve kaçınılması gerekenler

Her bölümde fotoğraftan gördüğün somut şekillere referans vererek yaz. "Sol kenarda bir kuş şekli görüyorum — bu sana güzel haberler geleceğini gösteriyor" gibi spesifik ol.`
    ),

  water: (question, profileContext) =>
    callAI(
      'Sen kadim su falı geleneğinin bilge yorumcususun. Türkçe, şiirsel ve etkileyici yaz.',
      `Soru: "${question}".${profileContext}\nSu falı geleneğine uygun, mistik ve derin bir yorum yap.`
    ),

  dailyHoroscope: (signName, profileContext) =>
    callAI(
      'Sen ünlü bir astrologsun. Türkçe, kısa ve motive edici yaz.',
      `${signName} burcu için günlük yorum hazırla. Aşk, kariyer, sağlık ve şans bölümlerini ayrı yaz. 1-10 arası puan ver.${profileContext}`
    ),

  profileAnalysis: (profileContext) =>
    callAI(
      'Sen dünyaca ünlü bir astrolog ve mistik danışmansın. Türkçe yaz, mistik ama samimi bir dille.',
      `Şu kişinin kozmik profilini çıkar:\n${profileContext}\n\nBaşlıklar:\n1. 🌟 Genel Karakter Analizi\n2. 💪 Güçlü Yönlerin\n3. ⚠️ Dikkat Etmen Gereken Alanlar\n4. ❤️ Aşk & İlişki Enerjin\n5. 💼 Kariyer & Para Enerjin\n6. 🔮 2026 Yılı Öngörüsü\n\nHer başlık için 2-3 cümle, kişiye özel ve spesifik yaz.`
    ),

  planetReading: (planet, profileContext) =>
    callAI(
      'Sen kadim astroloji bilgisine sahip bir kozmik danışmansın. Türkçe, mistik ve detaylı yaz.',
      `Kullanıcı bilgileri: ${profileContext}

Gezegen: ${planet.name} (${planet.symbol}) — ${planet.desc}

Kişiye özel yorum yap:
1. 🌟 ${planet.name}'ın Genel Etkisi (3-4 cümle)
2. ❤️ Aşk & İlişkilere Etkisi (2-3 cümle)
3. 💼 Kariyer & Para Etkisi (2-3 cümle)
4. 🧘 Ruhsal Gelişim Etkisi (2-3 cümle)
5. 📅 2026'da Bekleyen Etkiler — en az 4 tarih aralığı, retro dönemleri dahil (5-6 cümle)
6. ⚡ Kritik Dönemler (3-4 cümle)
7. 💡 Kişiye Özel Tavsiyeler (3-4 cümle)

Genel kalıplardan kaçın, detaylı ve kişiye özel yaz.`
    ),
};
