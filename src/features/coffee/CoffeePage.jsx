// src/features/coffee/CoffeePage.jsx
import { PageHeader, ProfileBadge, Button, AiResult } from '../../shared/components';
import { COFFEE_SYMBOLS } from '../../shared/constants';
import { baseCard, baseTextarea, baseInput, colors, fonts } from '../../shared/styles/theme';
import { useCoffee } from './hooks/useCoffee';

// ─── Mode Tab Switcher ───
function ModeSwitch({ mode, setMode }) {
  const tab = (id, icon, label) => ({
    flex: 1, padding: '12px 8px', borderRadius: 14, cursor: 'pointer',
    border: `1px solid ${mode === id ? colors.accent.purple : colors.border.default}`,
    background: mode === id ? `linear-gradient(135deg, #7c3aed33, #c084fc11)` : colors.bg.input,
    color: mode === id ? '#e8d5ff' : colors.text.muted,
    fontSize: 13, fontFamily: fonts.body, fontWeight: 500,
    textAlign: 'center', transition: 'all 0.3s',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
  });

  return (
    <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
      <div style={tab('photo', '📷', 'Fotoğraf')} onClick={() => setMode('photo')}>
        📷 Fotoğrafla Bak
      </div>
      <div style={tab('text', '✏️', 'Yazarak')} onClick={() => setMode('text')}>
        ✏️ Yazarak Anlat
      </div>
    </div>
  );
}

// ─── Photo Upload Area ───
function PhotoUpload({ image, imageLoading, openCamera, openGallery, removeImage, cameraRef, galleryRef, handleFileSelect }) {
  return (
    <div style={baseCard}>
      <div style={{ fontSize: 18, fontWeight: 400, color: colors.accent.purpleLight, marginBottom: 4, letterSpacing: 1 }}>
        ☕ Fincan Fotoğrafı
      </div>
      <div style={{ fontSize: 12, color: colors.text.muted, fontFamily: fonts.body, marginBottom: 14 }}>
        Fincanınızı ters çevirip bekletin, sonra fotoğrafını çekin
      </div>

      {/* Hidden File Inputs */}
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{ display: 'none' }}
        onChange={(e) => { if (e.target.files[0]) handleFileSelect(e.target.files[0]); e.target.value = ''; }}
      />
      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(e) => { if (e.target.files[0]) handleFileSelect(e.target.files[0]); e.target.value = ''; }}
      />

      {!image ? (
        <>
          {/* Upload Buttons */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
            <button onClick={openCamera} style={{
              flex: 1, padding: '20px 12px', borderRadius: 16,
              border: `2px dashed ${colors.accent.purpleDark}55`,
              background: `linear-gradient(145deg, #7c3aed11, #0d0a20)`,
              cursor: 'pointer', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 8, transition: 'all 0.3s',
            }}>
              <span style={{ fontSize: 32 }}>📸</span>
              <span style={{ fontSize: 13, color: colors.accent.purple, fontFamily: fonts.body, fontWeight: 500 }}>
                Kamera ile Çek
              </span>
              <span style={{ fontSize: 10, color: colors.text.dim, fontFamily: fonts.body }}>
                Anlık fotoğraf
              </span>
            </button>

            <button onClick={openGallery} style={{
              flex: 1, padding: '20px 12px', borderRadius: 16,
              border: `2px dashed ${colors.accent.purpleDark}55`,
              background: `linear-gradient(145deg, #c084fc11, #0d0a20)`,
              cursor: 'pointer', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 8, transition: 'all 0.3s',
            }}>
              <span style={{ fontSize: 32 }}>🖼️</span>
              <span style={{ fontSize: 13, color: colors.accent.purple, fontFamily: fonts.body, fontWeight: 500 }}>
                Galeriden Seç
              </span>
              <span style={{ fontSize: 10, color: colors.text.dim, fontFamily: fonts.body }}>
                Mevcut fotoğraf
              </span>
            </button>
          </div>

          {/* Tips */}
          <div style={{
            padding: 14, borderRadius: 12,
            background: `linear-gradient(135deg, #ffd70008, #0d0a20)`,
            border: `1px solid #ffd70022`,
          }}>
            <div style={{ fontSize: 12, color: '#ffd700', fontFamily: fonts.body, fontWeight: 500, marginBottom: 6 }}>
              💡 İyi Fotoğraf İçin İpuçları
            </div>
            <div style={{ fontSize: 11, color: colors.text.muted, fontFamily: fonts.body, lineHeight: 1.7 }}>
              • Fincanı iyi aydınlatılmış bir yerde çekin<br />
              • Fincanın tamamı görünsün<br />
              • Yakın çekim yapın, detaylar önemli<br />
              • Hem tabak hem fincanı çekebilirsiniz
            </div>
          </div>

          {imageLoading && (
            <div style={{ textAlign: 'center', padding: 20, color: colors.accent.purple, fontFamily: fonts.body, fontSize: 14 }}>
              📷 Fotoğraf işleniyor...
            </div>
          )}
        </>
      ) : (
        /* Image Preview */
        <div style={{ position: 'relative' }}>
          <img
            src={image.preview}
            alt="Fincan"
            style={{
              width: '100%', maxHeight: 350, objectFit: 'cover',
              borderRadius: 14, border: `2px solid ${colors.border.glow}`,
              boxShadow: `0 4px 30px #7c3aed22`,
            }}
          />

          {/* Overlay Status */}
          <div style={{
            position: 'absolute', top: 12, left: 12,
            padding: '6px 12px', borderRadius: 10,
            background: '#00000088', backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <span style={{ fontSize: 10, color: '#4ade80', fontFamily: fonts.body }}>✓ Fotoğraf Yüklendi</span>
          </div>

          {/* Remove Button */}
          <button
            onClick={removeImage}
            style={{
              position: 'absolute', top: 12, right: 12,
              width: 32, height: 32, borderRadius: '50%',
              background: '#ef444488', border: 'none',
              color: '#fff', fontSize: 14, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backdropFilter: 'blur(10px)',
            }}
          >
            ✕
          </button>

          {/* Change Photo */}
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <button onClick={openCamera} style={{
              flex: 1, padding: '10px', borderRadius: 10,
              border: `1px solid ${colors.border.default}`,
              background: colors.bg.input, cursor: 'pointer',
              fontSize: 12, color: colors.accent.purple, fontFamily: fonts.body,
            }}>
              📸 Tekrar Çek
            </button>
            <button onClick={openGallery} style={{
              flex: 1, padding: '10px', borderRadius: 10,
              border: `1px solid ${colors.border.default}`,
              background: colors.bg.input, cursor: 'pointer',
              fontSize: 12, color: colors.accent.purple, fontFamily: fonts.body,
            }}>
              🖼️ Başka Seç
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Text Input Area ───
function TextInput({ textInput, setTextInput, addSymbol }) {
  return (
    <div style={baseCard}>
      <div style={{ fontSize: 18, fontWeight: 400, color: colors.accent.purpleLight, marginBottom: 12 }}>
        Şekil Seç veya Yaz
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginBottom: 12 }}>
        {COFFEE_SYMBOLS.map((sym) => (
          <button
            key={sym}
            onClick={() => addSymbol(sym)}
            style={{
              padding: 10, borderRadius: 12,
              border: `1px solid ${colors.border.default}`,
              background: textInput.includes(sym) ? '#7c3aed33' : colors.bg.input,
              color: textInput.includes(sym) ? '#e8d5ff' : colors.accent.purple,
              cursor: 'pointer', fontSize: 13, fontFamily: fonts.body,
            }}
          >
            {sym}
          </button>
        ))}
      </div>
      <textarea
        style={baseTextarea}
        value={textInput}
        onChange={(e) => setTextInput(e.target.value)}
        placeholder="Fincanınızda gördüğünüz şekilleri yazın..."
      />
    </div>
  );
}

// ─── Main CoffeePage ───
export function CoffeePage() {
  const {
    mode, setMode,
    image, imageLoading, handleFileSelect, openCamera, openGallery, removeImage,
    cameraRef, galleryRef,
    textInput, setTextInput, extraNote, setExtraNote,
    addSymbol,
    result, loading,
    analyzeImage, analyzeText,
  } = useCoffee();

  return (
    <>
      <PageHeader icon="☕" title="Kahve Falı" subtitle="Fincanınız ne anlatıyor?" />
      <ProfileBadge />

      {/* Mode Switch */}
      <ModeSwitch mode={mode} setMode={setMode} />

      {mode === 'photo' ? (
        <>
          <PhotoUpload
            image={image}
            imageLoading={imageLoading}
            openCamera={openCamera}
            openGallery={openGallery}
            removeImage={removeImage}
            cameraRef={cameraRef}
            galleryRef={galleryRef}
            handleFileSelect={handleFileSelect}
          />

          {/* Extra Note */}
          {image && (
            <div style={baseCard}>
              <div style={{ fontSize: 14, color: colors.accent.purpleLight, fontFamily: fonts.body, marginBottom: 8 }}>
                💬 Eklemek istediğin bir not var mı? <span style={{ color: colors.text.dim }}>(opsiyonel)</span>
              </div>
              <input
                style={baseInput}
                value={extraNote}
                onChange={(e) => setExtraNote(e.target.value)}
                placeholder="Örn: Aşk hayatım hakkında merak ediyorum..."
              />
            </div>
          )}

          {/* Analyze Button */}
          {image && (
            <Button
              onClick={analyzeImage}
              loading={loading}
              loadingText="☕ Fincan okunuyor"
            >
              🔮 AI ile Fincanı Oku
            </Button>
          )}
        </>
      ) : (
        <>
          <TextInput
            textInput={textInput}
            setTextInput={setTextInput}
            addSymbol={addSymbol}
          />
          <Button
            onClick={analyzeText}
            loading={loading}
            loadingText="☕ Okunuyor"
          >
            🤖 AI ile Falımı Oku
          </Button>
        </>
      )}

      {/* Result */}
      {result && (
        <div style={{
          background: `linear-gradient(135deg, #1a0f3a, ${colors.bg.cardDark})`,
          border: `1px solid ${colors.border.glow}`,
          borderRadius: 16, padding: 20, marginTop: 16,
        }}>
          {mode === 'photo' && (
            <div style={{
              textAlign: 'center', marginBottom: 16,
              padding: '10px 16px', borderRadius: 12,
              background: 'linear-gradient(135deg, #7c3aed22, #ffd70011)',
              border: '1px solid #7c3aed33',
            }}>
              <span style={{ fontSize: 13, color: colors.accent.gold, fontFamily: fonts.body }}>
                🔮 Fotoğraf Analizi Tamamlandı — Fincanınız Okundu
              </span>
            </div>
          )}
          <div style={{
            whiteSpace: 'pre-wrap', fontSize: 14, lineHeight: 1.8,
            color: '#c9b8e0', fontFamily: fonts.body,
          }}>
            {result}
          </div>
        </div>
      )}
    </>
  );
}
