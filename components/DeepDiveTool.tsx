import React, { useState } from 'react';
import { deepDive } from '../services/geminiService';
import { Loader } from './common/Loader';
import { ResultDisplay } from './common/ResultDisplay';

interface DeepDiveToolProps {
    onInsertText: (textToInsert: string) => void;
}

export const DeepDiveTool: React.FC<DeepDiveToolProps> = ({ onInsertText }) => {
    const [prompt, setPrompt] = useState('');
    const [result, setResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsLoading(true);
        setError('');
        setResult('');
        try {
            const response = await deepDive(prompt);
            setResult(response);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'حدث خطأ غير معروف.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-4 h-full">
            <p className="text-gray-400 text-sm">اكتب طلبًا مفصلاً لإنشاء محتوى معقد وطويل. قد يستغرق هذا بضع لحظات.</p>
            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: اكتب نصًا لريل مدته 60 ثانية عن تاريخ الخط العربي، واجعله وصفيًا بصريًا ومؤثرًا عاطفيًا..."
                className="w-full flex-grow p-2 bg-gray-700 border border-gray-600 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-amber-500"
                rows={5}
            />
            <button
                onClick={handleGenerate}
                disabled={isLoading || !prompt}
                className="w-full px-4 py-3 bg-amber-600 text-white font-semibold rounded-md hover:bg-amber-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
                {isLoading ? <><Loader /> <span>جاري التفكير...</span></> : 'إنشاء نص'}
            </button>
            
            {error && <p className="text-red-400">{error}</p>}
            
            {result && (
                <ResultDisplay 
                    result={result} 
                    onActionClick={() => onInsertText(result)}
                    actionLabel="إدراج في المحرر"
                />
            )}
        </div>
    );
};