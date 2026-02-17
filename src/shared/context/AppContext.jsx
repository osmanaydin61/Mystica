// src/shared/context/AppContext.jsx
import { createContext, useContext, useReducer, useMemo } from 'react';
import { DEFAULT_PROFILE, RELATIONSHIP_STATUS, LIFE_FOCUS, PERSONALITY_TRAITS } from '../constants';
import { getSignFromDate } from '../constants/zodiacData';

// ─── State ───
const initialState = {
  page: 'home',
  profile: { ...DEFAULT_PROFILE },
  profileSaved: false,
  userSign: null,
  aiLoading: false,
};

// ─── Actions ───
const ActionTypes = {
  SET_PAGE: 'SET_PAGE',
  UPDATE_PROFILE: 'UPDATE_PROFILE',
  TOGGLE_PROFILE_ARRAY: 'TOGGLE_PROFILE_ARRAY',
  SAVE_PROFILE: 'SAVE_PROFILE',
  SET_AI_LOADING: 'SET_AI_LOADING',
};

// ─── Reducer ───
function appReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_PAGE:
      return { ...state, page: action.payload };

    case ActionTypes.UPDATE_PROFILE:
      return {
        ...state,
        profile: { ...state.profile, [action.payload.key]: action.payload.value },
      };

    case ActionTypes.TOGGLE_PROFILE_ARRAY: {
      const { key, value } = action.payload;
      const arr = state.profile[key];
      const updated = arr.includes(value)
        ? arr.filter((v) => v !== value)
        : [...arr, value];
      return {
        ...state,
        profile: { ...state.profile, [key]: updated },
      };
    }

    case ActionTypes.SAVE_PROFILE: {
      const sign = getSignFromDate(state.profile.birthDate);
      return { ...state, profileSaved: true, userSign: sign };
    }

    case ActionTypes.SET_AI_LOADING:
      return { ...state, aiLoading: action.payload };

    default:
      return state;
  }
}

// ─── Context ───
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const actions = useMemo(() => ({
    setPage: (page) => dispatch({ type: ActionTypes.SET_PAGE, payload: page }),
    updateProfile: (key, value) =>
      dispatch({ type: ActionTypes.UPDATE_PROFILE, payload: { key, value } }),
    toggleProfileArray: (key, value) =>
      dispatch({ type: ActionTypes.TOGGLE_PROFILE_ARRAY, payload: { key, value } }),
    saveProfile: () => dispatch({ type: ActionTypes.SAVE_PROFILE }),
    setAiLoading: (loading) =>
      dispatch({ type: ActionTypes.SET_AI_LOADING, payload: loading }),
  }), []);

  // Profil context string builder (AI prompt'ları için)
  const profileContext = useMemo(() => {
    const p = state.profile;
    const sign = state.userSign;
    if (!state.profileSaved) return '';

    const parts = [];
    if (p.name) parts.push(`İsim: ${p.name}`);
    if (p.birthDate) parts.push(`Doğum tarihi: ${p.birthDate}`);
    if (p.birthTime) parts.push(`Doğum saati: ${p.birthTime}`);
    if (p.birthCity) parts.push(`Doğum yeri: ${p.birthCity}`);
    if (sign) parts.push(`Burç: ${sign.name} (${sign.element}, ${sign.planet})`);
    if (p.gender) {
      const label = p.gender === 'male' ? 'Erkek' : p.gender === 'female' ? 'Kadın' : 'Diğer';
      parts.push(`Cinsiyet: ${label}`);
    }
    if (p.relationship) {
      const r = RELATIONSHIP_STATUS.find((r) => r.id === p.relationship);
      parts.push(`İlişki: ${r?.label}`);
    }
    if (p.occupation) parts.push(`Meslek: ${p.occupation}`);
    if (p.lifeFocus.length) {
      const labels = p.lifeFocus.map((f) => LIFE_FOCUS.find((l) => l.id === f)?.label).filter(Boolean);
      parts.push(`Odak: ${labels.join(', ')}`);
    }
    if (p.personalityTraits.length) {
      const labels = p.personalityTraits.map((t) => PERSONALITY_TRAITS.find((pt) => pt.id === t)?.label).filter(Boolean);
      parts.push(`Kişilik: ${labels.join(', ')}`);
    }
    if (p.currentMood) parts.push(`Ruh hali: ${p.currentMood}`);
    if (p.bigQuestion) parts.push(`Büyük soru: ${p.bigQuestion}`);

    return '\nKullanıcı bilgileri: ' + parts.join('. ') + '.';
  }, [state.profile, state.userSign, state.profileSaved]);

  const value = useMemo(
    () => ({ state, actions, profileContext }),
    [state, actions, profileContext]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Custom hook
export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
