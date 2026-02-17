// src/shared/constants/profileData.js

export const RELATIONSHIP_STATUS = [
  { id: 'single', label: 'Bekar', icon: '💫' },
  { id: 'relationship', label: 'İlişkide', icon: '💑' },
  { id: 'married', label: 'Evli', icon: '💍' },
  { id: 'complicated', label: 'Karmaşık', icon: '🌀' },
];

export const LIFE_FOCUS = [
  { id: 'career', label: 'Kariyer', icon: '💼' },
  { id: 'love', label: 'Aşk', icon: '❤️' },
  { id: 'health', label: 'Sağlık', icon: '🏥' },
  { id: 'money', label: 'Para', icon: '💰' },
  { id: 'spiritual', label: 'Maneviyat', icon: '🧘' },
  { id: 'education', label: 'Eğitim', icon: '📚' },
  { id: 'family', label: 'Aile', icon: '👨‍👩‍👧‍👦' },
  { id: 'travel', label: 'Seyahat', icon: '✈️' },
];

export const PERSONALITY_TRAITS = [
  { id: 'introvert', label: 'İçe dönük' },
  { id: 'extrovert', label: 'Dışa dönük' },
  { id: 'analytical', label: 'Analitik' },
  { id: 'creative', label: 'Yaratıcı' },
  { id: 'emotional', label: 'Duygusal' },
  { id: 'rational', label: 'Mantıkçı' },
  { id: 'ambitious', label: 'Hırslı' },
  { id: 'easygoing', label: 'Rahat' },
];

export const MOODS = [
  'Mutlu 😊', 'Huzurlu 🕊️', 'Endişeli 😟', 'Heyecanlı 🤩',
  'Kararsız 🤔', 'Yorgun 😴', 'Umutlu ✨', 'Kırılgan 💔',
];

export const GENDERS = [
  { id: 'male', label: 'Erkek', icon: '♂' },
  { id: 'female', label: 'Kadın', icon: '♀' },
  { id: 'other', label: 'Diğer', icon: '⚧' },
];

export const COFFEE_SYMBOLS = [
  'Kuş', 'Ağaç', 'Kalp', 'Yol', 'Göz', 'Yılan', 'At', 'Balık',
];

export const DEFAULT_PROFILE = {
  name: '', birthDate: '', birthTime: '', birthCity: '',
  gender: '', relationship: '', occupation: '',
  lifeFocus: [], personalityTraits: [],
  currentMood: '', bigQuestion: '',
};
