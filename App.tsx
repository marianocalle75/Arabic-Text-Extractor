
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import DropZone from './components/DropZone';
import ResultDisplay from './components/ResultDisplay';
import { extractArabicText } from './services/geminiService';
import { ImageState } from './types';

const App: React.FC = () => {
  const [imageState, setImageState] = useState<ImageState>({ file: null, previewUrl: null });
  const [extractedText, setExtractedText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setImageState({
        file,
        previewUrl: reader.result as string
      });
      setError(null);
      processImage(reader.result as string, file.type);
    };
    reader.readAsDataURL(file);
  };

  const processImage = async (base64: string, mimeType: string) => {
    setLoading(true);
    setExtractedText('');
    try {
      const text = await extractArabicText(base64, mimeType);
      setExtractedText(text);
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error inesperado.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImageState({ file: null, previewUrl: null });
    setExtractedText('');
    setError(null);
  };

  return (
    <div className="min-h-screen pb-20 bg-slate-50">
      <Header />
      
      <main className="container mx-auto px-4 max-w-4xl">
        {!imageState.previewUrl ? (
          <DropZone onImageSelect={handleImageSelect} isLoading={loading} />
        ) : (
          <div className="flex flex-col items-center">
            <div className="relative group w-full max-w-lg mb-8">
              <img 
                src={imageState.previewUrl} 
                alt="Selected" 
                className="w-full rounded-xl shadow-lg border-4 border-white object-contain max-h-[400px]"
              />
              <button 
                onClick={handleReset}
                className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-2 shadow-md hover:bg-red-600 transition-colors z-10"
                title="Quitar imagen"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            
            {error && (
              <div className="w-full max-w-2xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                {error}
              </div>
            )}

            <ResultDisplay text={extractedText} isLoading={loading} />

            {!loading && (extractedText || error) && (
              <button 
                onClick={handleReset}
                className="mt-8 flex items-center gap-2 px-6 py-3 bg-white text-slate-700 font-semibold rounded-xl shadow-sm border border-slate-200 hover:bg-slate-50 transition-all active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
                Subir otra imagen
              </button>
            )}
          </div>
        )}

        <div className="mt-12 text-center text-slate-400 text-sm">
          <p>Las imágenes se procesan directamente y no se guardan en ningún servidor.</p>
        </div>
      </main>

      {/* Instrucciones para móviles */}
      {!imageState.previewUrl && (
        <div className="md:hidden fixed bottom-4 left-4 right-4 bg-white/90 backdrop-blur border border-slate-200 p-3 rounded-xl shadow-xl flex items-center justify-between">
          <span className="text-xs font-medium text-slate-600">Pega una captura o selecciona imagen</span>
          <label className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold cursor-pointer">
            Subir
            <input type="file" className="hidden" accept="image/*" onChange={(e) => e.target.files && handleImageSelect(e.target.files[0])} />
          </label>
        </div>
      )}
    </div>
  );
};

export default App;
