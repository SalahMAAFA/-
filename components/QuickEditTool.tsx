import React, { useState } from 'react';
import { quickEdit } from '../services/geminiService';
import { Loader } from './common/Loader';
import { ResultDisplay } from './common/ResultDisplay';

interface QuickEditToolProps {
    scriptText: string;
    onTextUpdate: (newText: string) => void;
}

const EDIT_ACTIONS = [
    { id: 'improve', label: 'تحسين الصياغة', instruction: 'Improve the phrasing and flow of the following Arabic text. Respond ONLY with the improved Arabic text.' },
    { id: 'title', label: 'اقتراح عنوان', instruction: 'Suggest 5 catchy titles in Arabic for the following text. Respond ONLY with the titles in Arabic.' },
    { id: 'engaging', label: 'جعله أكثر جاذبية', instruction: 'Make the following Arabic script more engaging for a social media audience. Respond ONLY with the improved Arabic script.' },
    { id: 'formal', label: 'تغيير النبرة إلى رسمية', instruction: 'Rewrite the following Arabic script in a formal tone. Respond ONLY with the rewritten Arabic script.' },
];

export const QuickEditTool: React.FC<QuickEditToolProps> = ({ scriptText, onTextUpdate }) => {
    const [result, setResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [activeAction, setActiveAction] = useState('');

    const handleEdit = async (instruction: string, actionId: string) => {
        if (!scriptText) {
            setError('الرجاء كتابة نص في المحرر أولاً.');
            return;
        };
        setIsLoading(true);
        setActiveAction(actionId);
        setError('');
        setResult('');
        try {
            const response = await quickEdit(scriptText, instruction);
            setResult(response);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'حدث خطأ غير معروف.');
        } finally {
            setIsLoading(false);
            setActiveAction('');
        }
    };
    
    return (
        <div className="flex flex-col gap-4 h-full">
            <p className="text-gray-400 text-sm">استخدم هذه الأدوات لإجراء تعديلات سريعة على النص في المحرر.</p>
            <div className="grid grid-cols-2 gap-2">
                {EDIT_ACTIONS.map(action => (
                    <button
                        key={action.id}
                        onClick={() => handleEdit(action.instruction, action.id)}
                        disabled={isLoading || !scriptText}
                        className="p-3 bg-gray-700 text-sm text-center rounded-md hover:bg-gray-600 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
                    >
                        {isLoading && activeAction === action.id ? <Loader /> : action.label}
                    </button>
                ))}
            </div>
            
            {error && <p className="text-red-400 mt-2">{error}</p>}

            {result && (
                <ResultDisplay 
                    result={result}
                    onActionClick={() => onTextUpdate(result)}
                    actionLabel="استبدال في المحرر"
                />
            )}
        </div>
    );
};