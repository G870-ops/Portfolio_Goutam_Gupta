import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Palette,
  Image as ImageIcon,
  Video,
  Upload,
  Link2,
  RotateCcw,
  Trash2,
  Volume2,
  VolumeX,
  Check,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { isSafeMediaUrl, isValidHexColor, formatFileSize } from '../utils/bgStorage';

const COLOR_PRESETS = [
  { name: 'Obsidian', hex: '#03050a' },
  { name: 'Midnight', hex: '#071326' },
  { name: 'Deep Violet', hex: '#120724' },
  { name: 'Forest', hex: '#041a14' },
  { name: 'Crimson', hex: '#1c0610' },
  { name: 'Slate', hex: '#111827' },
  { name: 'Charcoal', hex: '#1c1917' },
  { name: 'Navy', hex: '#0a192f' },
];

const GRADIENT_PRESETS = [
  {
    name: 'Cyber Dusk',
    base: '#060714',
    value: 'radial-gradient(circle at 20% 20%, rgba(0,243,255,0.22), transparent 45%), radial-gradient(circle at 80% 75%, rgba(255,0,255,0.2), transparent 48%), linear-gradient(135deg, #04050e 0%, #0d0a1f 100%)',
  },
  {
    name: 'Deep Ocean',
    base: '#041322',
    value: 'linear-gradient(135deg, #020b18 0%, #06283d 55%, #031525 100%)',
  },
  {
    name: 'Aurora Dark',
    base: '#041417',
    value: 'radial-gradient(circle at 15% 10%, rgba(57,255,20,0.16), transparent 45%), radial-gradient(circle at 85% 25%, rgba(0,243,255,0.18), transparent 45%), linear-gradient(160deg, #030a0f 0%, #041918 100%)',
  },
  {
    name: 'Carbon Plum',
    base: '#120718',
    value: 'linear-gradient(145deg, #09030f 0%, #1d092b 50%, #08040e 100%)',
  },
  {
    name: 'Ember Night',
    base: '#160908',
    value: 'radial-gradient(circle at 75% 20%, rgba(251,113,133,0.18), transparent 45%), linear-gradient(135deg, #0d0507 0%, #240c11 55%, #0b070a 100%)',
  },
  {
    name: 'Graphite',
    base: '#0f172a',
    value: 'linear-gradient(135deg, #090d16 0%, #1e293b 50%, #090d16 100%)',
  },
];

const MATRIX_PRESETS = ['#00f3ff', '#ff00ff', '#39ff14', '#f59e0b', '#60a5fa', '#ffffff'];

const BackgroundCustomizer = ({
  isOpen,
  onClose,
  settings,
  mediaSrc,
  runtimeError,
  onClearRuntimeError,
  onUpdateSettings,
  onApplyMediaUrl,
  onUploadMedia,
  onRemoveMedia,
  onReset,
}) => {
  const [tab, setTab] = useState(settings.bgType || 'color');
  const [hexInput, setHexInput] = useState(settings.bgColor || '#03050a');
  const [imageUrlInput, setImageUrlInput] = useState(
    settings.mediaSource === 'url' && settings.mediaKind === 'image' ? settings.mediaUrl : ''
  );
  const [videoUrlInput, setVideoUrlInput] = useState(
    settings.mediaSource === 'url' && settings.mediaKind === 'video' ? settings.mediaUrl : ''
  );
  const [status, setStatus] = useState({ type: '', text: '' });
  const [uploading, setUploading] = useState(false);

  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);

  useEffect(() => {
    setHexInput(settings.bgColor || '#03050a');
  }, [settings.bgColor]);

  useEffect(() => {
    if (isOpen) {
      setTab(settings.bgType || 'color');
      setStatus({ type: '', text: '' });
      setImageUrlInput(
        settings.mediaSource === 'url' && settings.mediaKind === 'image' ? settings.mediaUrl : ''
      );
      setVideoUrlInput(
        settings.mediaSource === 'url' && settings.mediaKind === 'video' ? settings.mediaUrl : ''
      );
    }
  }, [isOpen]);

  const showMessage = (type, text) => {
    setStatus({ type, text });
    if (type === 'success') {
      setTimeout(() => setStatus((prev) => (prev.text === text ? { type: '', text: '' } : prev)), 2800);
    }
  };

  const handleHexChange = (val) => {
    setHexInput(val);
    const normalized = val.startsWith('#') ? val : `#${val}`;
    if (isValidHexColor(normalized)) {
      onClearRuntimeError();
      onUpdateSettings({ bgType: 'color', bgColor: normalized, bgGradient: '' });
    }
  };

  const handleApplyImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!isSafeMediaUrl(trimmed, 'image')) {
      showMessage('error', 'Enter a valid image URL (https://..., /path, or base64 image).');
      return;
    }
    onClearRuntimeError();
    onApplyMediaUrl('image', trimmed);
    showMessage('success', 'Background image applied.');
  };

  const handleApplyVideoUrl = () => {
    const trimmed = videoUrlInput.trim();
    if (!isSafeMediaUrl(trimmed, 'video')) {
      showMessage('error', 'Enter a valid direct video URL (.mp4, .webm, .ogg).');
      return;
    }
    if (/youtube\.com|youtu\.be|vimeo\.com/i.test(trimmed)) {
      showMessage('error', 'Use a direct .mp4 / .webm link or upload a video file (YouTube links cannot play as raw backgrounds).');
      return;
    }
    onClearRuntimeError();
    onApplyMediaUrl('video', trimmed);
    showMessage('success', 'Background video applied.');
  };

  const handleFileSelected = async (kind, file) => {
    if (!file) return;
    const isValidType =
      kind === 'image' ? file.type.startsWith('image/') : file.type.startsWith('video/');
    if (!isValidType) {
      showMessage('error', `Please select a valid ${kind} file.`);
      return;
    }
    setUploading(true);
    onClearRuntimeError();
    try {
      const result = await onUploadMedia(kind, file);
      if (result?.warning) {
        showMessage('error', result.warning);
      } else {
        showMessage('success', `${kind === 'image' ? 'Image' : 'Video'} applied (${formatFileSize(file.size)}).`);
      }
    } catch (err) {
      showMessage('error', err.message || `Failed to load ${kind} file.`);
    } finally {
      setUploading(false);
    }
  };

  const activeError = status.type === 'error' ? status.text : runtimeError;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-[55] bg-black/20"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '100%', opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.6 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Background Studio"
            className="fixed top-0 right-0 h-full w-full max-w-sm z-[60] bg-[#060913]/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl flex flex-col"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan">
                  <Palette className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-orbitron font-bold text-sm text-white tracking-wider">
                    BACKGROUND_STUDIO
                  </h2>
                  <p className="text-[11px] font-rajdhani text-gray-400">
                    Customize color, image, or video live
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close Background Studio"
                className="p-1.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-5 pt-4">
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/10 font-orbitron text-[11px]">
                {[
                  { id: 'color', label: 'Color', icon: Palette },
                  { id: 'image', label: 'Image', icon: ImageIcon },
                  { id: 'video', label: 'Video', icon: Video },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => {
                      setTab(id);
                      setStatus({ type: '', text: '' });
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-lg font-semibold transition-all ${
                      tab === id
                        ? 'bg-cyber-cyan text-black shadow-glow-cyan'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {activeError && (
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-red-300 text-xs font-rajdhani flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-400" />
                  <span>{activeError}</span>
                </div>
              )}

              {status.type === 'success' && status.text && (
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-cyber-green/40 text-cyber-green text-xs font-rajdhani flex items-center gap-2">
                  <Check className="w-4 h-4 flex-shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              {tab === 'color' && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-[11px] font-orbitron text-gray-300 uppercase tracking-wider mb-2.5">
                      Custom Background Color
                    </label>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={isValidHexColor(settings.bgColor) ? settings.bgColor : '#03050a'}
                        onChange={(e) => {
                          onClearRuntimeError();
                          setHexInput(e.target.value);
                          onUpdateSettings({ bgType: 'color', bgColor: e.target.value, bgGradient: '' });
                        }}
                        className="w-12 h-10 rounded-xl bg-transparent border border-white/15 cursor-pointer p-0.5"
                      />
                      <input
                        type="text"
                        value={hexInput}
                        onChange={(e) => handleHexChange(e.target.value)}
                        placeholder="#03050a"
                        className="flex-1 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs outline-none focus:border-cyber-cyan transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-orbitron text-gray-300 uppercase tracking-wider mb-2.5">
                      Solid Presets
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {COLOR_PRESETS.map((preset) => {
                        const active =
                          settings.bgType === 'color' &&
                          !settings.bgGradient &&
                          settings.bgColor.toLowerCase() === preset.hex.toLowerCase();
                        return (
                          <button
                            key={preset.hex}
                            onClick={() => {
                              onClearRuntimeError();
                              setHexInput(preset.hex);
                              onUpdateSettings({ bgType: 'color', bgColor: preset.hex, bgGradient: '' });
                            }}
                            className={`group flex flex-col items-center gap-1 p-1.5 rounded-xl border transition-all ${
                              active
                                ? 'border-cyber-cyan bg-cyber-cyan/10'
                                : 'border-white/10 bg-white/[0.02] hover:border-white/30'
                            }`}
                          >
                            <span
                              className="w-full h-7 rounded-lg border border-white/15"
                              style={{ backgroundColor: preset.hex }}
                            />
                            <span className="text-[10px] font-rajdhani text-gray-300 truncate w-full text-center">
                              {preset.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-orbitron text-gray-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-cyber-pink" />
                      <span>Gradient Themes</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {GRADIENT_PRESETS.map((grad) => {
                        const active = settings.bgType === 'color' && settings.bgGradient === grad.value;
                        return (
                          <button
                            key={grad.name}
                            onClick={() => {
                              onClearRuntimeError();
                              onUpdateSettings({ bgType: 'color', bgColor: grad.base, bgGradient: grad.value });
                            }}
                            className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all ${
                              active
                                ? 'border-cyber-cyan bg-cyber-cyan/10'
                                : 'border-white/10 bg-white/[0.02] hover:border-white/30'
                            }`}
                          >
                            <span
                              className="w-8 h-8 rounded-lg border border-white/15 flex-shrink-0"
                              style={{ background: grad.value }}
                            />
                            <span className="text-xs font-rajdhani font-semibold text-gray-200 truncate">
                              {grad.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'image' && (
                <div className="space-y-4">
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      handleFileSelected('image', e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                  <button
                    onClick={() => imageInputRef.current?.click()}
                    disabled={uploading}
                    className="w-full p-5 rounded-2xl border-2 border-dashed border-cyber-cyan/35 bg-cyber-cyan/[0.04] hover:bg-cyber-cyan/[0.09] hover:border-cyber-cyan transition-all flex flex-col items-center gap-2 text-center disabled:opacity-50"
                  >
                    <Upload className="w-6 h-6 text-cyber-cyan" />
                    <span className="font-orbitron text-xs font-bold text-white">
                      {uploading ? 'LOADING IMAGE...' : 'UPLOAD IMAGE FILE'}
                    </span>
                    <span className="text-[11px] font-rajdhani text-gray-400">
                      JPG, PNG, WebP, GIF from your device
                    </span>
                  </button>

                  <div>
                    <label className="block text-[11px] font-orbitron text-gray-300 uppercase tracking-wider mb-2">
                      Or Paste Image URL
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Link2 className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="url"
                          value={imageUrlInput}
                          onChange={(e) => setImageUrlInput(e.target.value)}
                          placeholder="https://example.com/bg.jpg"
                          className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-rajdhani text-xs outline-none focus:border-cyber-cyan transition-colors"
                        />
                      </div>
                      <button
                        onClick={handleApplyImageUrl}
                        className="px-3.5 py-2 rounded-xl bg-cyber-cyan text-black font-orbitron font-bold text-[11px] hover:bg-white transition-all"
                      >
                        APPLY
                      </button>
                    </div>
                  </div>

                  {settings.bgType === 'image' && mediaSrc && (
                    <div className="space-y-2">
                      <div className="relative h-28 rounded-xl overflow-hidden border border-white/15 bg-black/50">
                        <img
                          src={mediaSrc}
                          alt="Current background"
                          className="w-full h-full object-cover"
                        />
                        <button
                          onClick={() => {
                            onRemoveMedia();
                            setImageUrlInput('');
                            showMessage('success', 'Background image removed.');
                          }}
                          className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/80 border border-red-500/40 text-red-400 hover:bg-red-950 transition-colors"
                          title="Remove background image"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {settings.mediaName && (
                        <p className="text-[11px] font-mono text-gray-400 truncate">
                          Active: {settings.mediaName}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              {tab === 'video' && (
                <div className="space-y-4">
                  <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/mp4,video/webm,video/ogg,video/*"
                    className="hidden"
                    onChange={(e) => {
                      handleFileSelected('video', e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                  <button
                    onClick={() => videoInputRef.current?.click()}
                    disabled={uploading}
                    className="w-full p-5 rounded-2xl border-2 border-dashed border-cyber-pink/35 bg-cyber-pink/[0.04] hover:bg-cyber-pink/[0.09] hover:border-cyber-pink transition-all flex flex-col items-center gap-2 text-center disabled:opacity-50"
                  >
                    <Upload className="w-6 h-6 text-cyber-pink" />
                    <span className="font-orbitron text-xs font-bold text-white">
                      {uploading ? 'LOADING VIDEO...' : 'UPLOAD VIDEO FILE'}
                    </span>
                    <span className="text-[11px] font-rajdhani text-gray-400">
                      MP4, WebM, OGG looping in background
                    </span>
                  </button>

                  <div>
                    <label className="block text-[11px] font-orbitron text-gray-300 uppercase tracking-wider mb-2">
                      Or Paste Direct Video URL
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Link2 className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="url"
                          value={videoUrlInput}
                          onChange={(e) => setVideoUrlInput(e.target.value)}
                          placeholder="https://example.com/loop.mp4"
                          className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-rajdhani text-xs outline-none focus:border-cyber-pink transition-colors"
                        />
                      </div>
                      <button
                        onClick={handleApplyVideoUrl}
                        className="px-3.5 py-2 rounded-xl bg-cyber-pink text-black font-orbitron font-bold text-[11px] hover:bg-white transition-all"
                      >
                        APPLY
                      </button>
                    </div>
                  </div>

                  {settings.bgType === 'video' && mediaSrc && (
                    <div className="space-y-2">
                      <div className="relative h-28 rounded-xl overflow-hidden border border-white/15 bg-black/50">
                        <video
                          src={mediaSrc}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2 flex gap-1.5">
                          <button
                            onClick={() => onUpdateSettings({ videoMuted: !settings.videoMuted })}
                            className="p-1.5 rounded-lg bg-black/80 border border-white/20 text-gray-200 hover:border-cyber-cyan hover:text-cyber-cyan transition-colors"
                            title={settings.videoMuted ? 'Unmute background video' : 'Mute background video'}
                          >
                            {settings.videoMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            onClick={() => {
                              onRemoveMedia();
                              setVideoUrlInput('');
                              showMessage('success', 'Background video removed.');
                            }}
                            className="p-1.5 rounded-lg bg-black/80 border border-red-500/40 text-red-400 hover:bg-red-950 transition-colors"
                            title="Remove background video"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      {settings.mediaName && (
                        <p className="text-[11px] font-mono text-gray-400 truncate">
                          Active: {settings.mediaName}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-orbitron text-gray-300 uppercase tracking-wider">
                    Matrix Effect
                  </span>
                  <button
                    onClick={() => onUpdateSettings({ showMatrix: !settings.showMatrix })}
                    className={`px-3 py-1 rounded-full text-[10px] font-orbitron font-bold border transition-all ${
                      settings.showMatrix
                        ? 'bg-cyber-cyan/15 border-cyber-cyan text-cyber-cyan'
                        : 'bg-white/[0.04] border-white/15 text-gray-400'
                    }`}
                  >
                    {settings.showMatrix ? 'ON' : 'OFF'}
                  </button>
                </div>

                {settings.showMatrix && (
                  <>
                    <div className="flex items-center gap-2">
                      {MATRIX_PRESETS.map((c) => (
                        <button
                          key={c}
                          onClick={() => onUpdateSettings({ matrixColor: c })}
                          aria-label={`Matrix color ${c}`}
                          className={`w-5 h-5 rounded-full border border-white/25 transition-transform ${
                            settings.matrixColor?.toLowerCase() === c.toLowerCase()
                              ? 'scale-125 ring-2 ring-white/60'
                              : 'opacity-70 hover:opacity-100'
                          }`}
                          style={{ backgroundColor: c }}
                        />
                      ))}
                      <input
                        type="color"
                        value={isValidHexColor(settings.matrixColor) ? settings.matrixColor : '#00f3ff'}
                        onChange={(e) => onUpdateSettings({ matrixColor: e.target.value })}
                        title="Custom Matrix color"
                        className="w-6 h-6 rounded-full bg-transparent border border-white/20 cursor-pointer ml-auto"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] font-rajdhani text-gray-400 mb-1">
                        <span>Matrix Opacity</span>
                        <span className="font-mono text-cyber-cyan">{settings.matrixOpacity}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="60"
                        value={settings.matrixOpacity}
                        onChange={(e) => onUpdateSettings({ matrixOpacity: Number(e.target.value) })}
                        className="w-full accent-cyan-400"
                      />
                    </div>
                  </>
                )}

                <div>
                  <div className="flex justify-between text-[11px] font-rajdhani text-gray-400 mb-1">
                    <span>Media Dim Overlay</span>
                    <span className="font-mono text-cyber-cyan">{settings.overlayOpacity}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="90"
                    value={settings.overlayOpacity}
                    onChange={(e) => onUpdateSettings({ overlayOpacity: Number(e.target.value) })}
                    className="w-full accent-cyan-400"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-rajdhani text-gray-400 mb-1">
                    <span>Background Blur</span>
                    <span className="font-mono text-cyber-cyan">{settings.blur}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    value={settings.blur}
                    onChange={(e) => onUpdateSettings({ blur: Number(e.target.value) })}
                    className="w-full accent-pink-500"
                  />
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-white/10 bg-black/40 flex items-center gap-2.5">
              <button
                onClick={() => {
                  onReset();
                  setImageUrlInput('');
                  setVideoUrlInput('');
                  setTab('color');
                  showMessage('success', 'Restored default background.');
                }}
                className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-white/15 text-gray-300 hover:text-white hover:border-white/30 font-orbitron text-[11px] transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>RESET</span>
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl bg-cyber-cyan text-black font-orbitron font-bold text-xs tracking-wider hover:bg-white transition-all shadow-glow-cyan"
              >
                DONE
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default BackgroundCustomizer;
