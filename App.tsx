import React, { useState, useCallback } from 'react';
import { ScriptEditor } from './components/ScriptEditor';
import { AssistantPanel } from './components/AssistantPanel';

const App: React.FC = () => {
    const [scriptText, setScriptText] = useState<string>('');

    const handleTextUpdate = useCallback((newText: string) => {
        setScriptText(newText);
    }, []);
    
    const handleInsertText = useCallback((textToInsert: string) => {
        setScriptText(prev => prev + '\n\n' + textToInsert);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-slate-800 text-gray-200">
            <header className="p-4 border-b border-gray-700/50">
                <h1 className="text-3xl md:text-4xl text-center font-amiri text-amber-400">
                    استوديو النص العربي بالذكاء الاصطناعي
                </h1>
                <p className="text-center text-gray-400 mt-1">
                    لإنشاء نصوص الريلز ومقاطع الفيديو الرقمية
                </p>
            </header>
            <main className="flex flex-col md:flex-row gap-4 p-4 max-w-7xl mx-auto">
                <div className="flex-grow md:w-3/5">
                    <ScriptEditor scriptText={scriptText} onTextUpdate={handleTextUpdate} />
                </div>
                <div className="md:w-2/5">
                    <AssistantPanel 
                        scriptText={scriptText} 
                        onTextUpdate={handleTextUpdate}
                        onInsertText={handleInsertText}
                    />
                </div>
            </main>
        </div>
    );
};

export default App;