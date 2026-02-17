// src/features/coffee/hooks/useCoffee.js
import { useState, useCallback, useRef } from 'react';
import { prompts } from '../../../shared/services/aiService';
import { useApp } from '../../../shared/context/AppContext';

/**
 * Dosyayı base64'e çevirir ve media type döndürür
 */
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const base64 = dataUrl.split(',')[1];
      const mediaType = file.type || 'image/jpeg';
      resolve({ base64, mediaType, preview: dataUrl });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Resmi max boyuta resize eder (API token tasarrufu + hız)
 */
function resizeImage(file, maxSize = 1024) {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width <= maxSize && height <= maxSize) {
        fileToBase64(file).then(resolve);
        return;
      }
      const ratio = Math.min(maxSize / width, maxSize / height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob((blob) => {
        const resizedFile = new File([blob], file.name, { type: 'image/jpeg' });
        fileToBase64(resizedFile).then(resolve);
      }, 'image/jpeg', 0.85);
    };
    img.src = url;
  });
}

export function useCoffee() {
  const { profileContext } = useApp();

  // Mode: 'photo' or 'text'
  const [mode, setMode] = useState('photo');

  // Image state
  const [image, setImage] = useState(null); // { base64, mediaType, preview }
  const [imageLoading, setImageLoading] = useState(false);
  const cameraRef = useRef(null);
  const galleryRef = useRef(null);

  // Text state
  const [textInput, setTextInput] = useState('');

  // Extra note for photo mode
  const [extraNote, setExtraNote] = useState('');

  // Result
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // ─── Image Handlers ───
  const handleFileSelect = useCallback(async (file) => {
    if (!file) return;
    setImageLoading(true);
    try {
      const data = await resizeImage(file, 1024);
      setImage(data);
      setResult(null);
    } catch (err) {
      console.error('Image process error:', err);
    }
    setImageLoading(false);
  }, []);

  const openCamera = useCallback(() => {
    if (cameraRef.current) cameraRef.current.click();
  }, []);

  const openGallery = useCallback(() => {
    if (galleryRef.current) galleryRef.current.click();
  }, []);

  const removeImage = useCallback(() => {
    setImage(null);
    setResult(null);
  }, []);

  // ─── Analysis ───
  const analyzeImage = useCallback(async () => {
    if (!image) return;
    setLoading(true);
    const res = await prompts.coffeeImage(
      image.base64,
      image.mediaType,
      extraNote,
      profileContext
    );
    setResult(res);
    setLoading(false);
  }, [image, extraNote, profileContext]);

  const analyzeText = useCallback(async () => {
    if (!textInput.trim()) return;
    setLoading(true);
    const res = await prompts.coffee(textInput, profileContext);
    setResult(res);
    setLoading(false);
  }, [textInput, profileContext]);

  const addSymbol = useCallback((sym) => {
    setTextInput((prev) => (prev ? prev + ', ' + sym : sym));
  }, []);

  return {
    mode, setMode,
    image, imageLoading, handleFileSelect, openCamera, openGallery, removeImage,
    cameraRef, galleryRef,
    textInput, setTextInput, extraNote, setExtraNote,
    addSymbol,
    result, loading,
    analyzeImage, analyzeText,
  };
}
