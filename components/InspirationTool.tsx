import React, { useState } from 'react';
import { getInspiration } from '../services/geminiService';
import { GroundingChunk } from '../types';
import { Loader } from './common/Loader';
import { ResultDisplay } from './common/ResultDisplay';

interface InspirationToolProps {
    onInsertText: (textToInsert: string) => void;
}

export const InspirationTool: React.FC<InspirationToolProps> = ({ onInsertText }) => {
    const [prompt, setPrompt] = useState('');
    const [result, setResult] = useState('');
    const [sources, setSources] = useState<GroundingChunk[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsLoading(true);
        setError('');
        setResult('');
        setSources([]);
        try {
            const response = await getInspiration(prompt);
            setResult(response.text);
            if (response.metadata?.groundingChunks) {
                setSources(response.metadata.groundingChunks);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'حدث خطأ غير معروف.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-4 h-full">
            <p className="text-gray-400 text-sm">أدخل موضوعًا للحصول على أفكار للنصوص مدعومة ببحث Google.</p>
            <div className="flex gap-2">
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="مثال: وصفات صحية لرمضان"
                    className="flex-grow p-2 rounded-md bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <button
                    onClick={handleGenerate}
                    disabled={isLoading || !prompt}
                    className="px-4 py-2 bg-amber-600 text-white font-semibold rounded-md hover:bg-amber-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
                >
                    {isLoading ? <Loader /> : 'توليد'}
                </button>
            </div>
            
            {error && <p className="text-red-400">{error}</p>}
            
            {result && (
                <ResultDisplay 
                    result={result} 
                    sources={sources} 
                    onActionClick={() => onInsertText(result)}
                    actionLabel="إدراج في المحرر"
                />
            )}
        </div>
    );
};