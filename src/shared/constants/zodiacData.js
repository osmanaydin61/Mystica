// src/shared/constants/zodiacData.js

export const ZODIAC_SIGNS = [
  { name: 'Koç', symbol: '♈', date: '21 Mar - 19 Nis', element: 'Ateş', planet: 'Mars', color: '#FF4444', traits: 'Cesur, enerjik, lider ruhlu' },
  { name: 'Boğa', symbol: '♉', date: '20 Nis - 20 May', element: 'Toprak', planet: 'Venüs', color: '#4CAF50', traits: 'Sadık, sabırlı, kararlı' },
  { name: 'İkizler', symbol: '♊', date: '21 May - 20 Haz', element: 'Hava', planet: 'Merkür', color: '#FFD700', traits: 'Meraklı, uyumlu, zeki' },
  { name: 'Yengeç', symbol: '♋', date: '21 Haz - 22 Tem', element: 'Su', planet: 'Ay', color: '#90CAF9', traits: 'Duygusal, koruyucu, sezgisel' },
  { name: 'Aslan', symbol: '♌', date: '23 Tem - 22 Ağu', element: 'Ateş', planet: 'Güneş', color: '#FF9800', traits: 'Karizmatik, yaratıcı, cömert' },
  { name: 'Başak', symbol: '♍', date: '23 Ağu - 22 Eyl', element: 'Toprak', planet: 'Merkür', color: '#8BC34A', traits: 'Analitik, düzenli, yardımsever' },
  { name: 'Terazi', symbol: '♎', date: '23 Eyl - 22 Eki', element: 'Hava', planet: 'Venüs', color: '#E91E63', traits: 'Diplomatik, zarif, adil' },
  { name: 'Akrep', symbol: '♏', date: '23 Eki - 21 Kas', element: 'Su', planet: 'Plüton', color: '#9C27B0', traits: 'Tutkulu, gizemli, kararlı' },
  { name: 'Yay', symbol: '♐', date: '22 Kas - 21 Ara', element: 'Ateş', planet: 'Jüpiter', color: '#3F51B5', traits: 'Maceracı, iyimser, özgür' },
  { name: 'Oğlak', symbol: '♑', date: '22 Ara - 19 Oca', element: 'Toprak', planet: 'Satürn', color: '#795548', traits: 'Disiplinli, hırslı, sorumluluk sahibi' },
  { name: 'Kova', symbol: '♒', date: '20 Oca - 18 Şub', element: 'Hava', planet: 'Uranüs', color: '#00BCD4', traits: 'Yenilikçi, bağımsız, insancıl' },
  { name: 'Balık', symbol: '♓', date: '19 Şub - 20 Mar', element: 'Su', planet: 'Neptün', color: '#7E57C2', traits: 'Hayalperest, empatik, sanatsal' },
];

// Doğum tarihinden burç hesaplama
export const getSignFromDate = (dateStr) => {
  if (!dateStr) return null;
  const month = parseInt(dateStr.split('-')[1]);
  const day = parseInt(dateStr.split('-')[2]);
  const ranges = [
    [3, 21, 4, 19, 0], [4, 20, 5, 20, 1], [5, 21, 6, 20, 2],
    [6, 21, 7, 22, 3], [7, 23, 8, 22, 4], [8, 23, 9, 22, 5],
    [9, 23, 10, 22, 6], [10, 23, 11, 21, 7], [11, 22, 12, 21, 8],
    [12, 22, 1, 19, 9], [1, 20, 2, 18, 10], [2, 19, 3, 20, 11],
  ];
  for (const [sm, sd, em, ed, idx] of ranges) {
    if ((month === sm && day >= sd) || (month === em && day <= ed)) {
      return ZODIAC_SIGNS[idx];
    }
  }
  return null;
};
