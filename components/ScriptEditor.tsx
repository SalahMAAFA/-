import React from 'react';

interface ScriptEditorProps {
    scriptText: string;
    onTextUpdate: (newText: string) => void;
}

export const ScriptEditor: React.FC<ScriptEditorProps> = ({ scriptText, onTextUpdate }) => {
    return (
        <div className="bg-gray-800/50 rounded-lg shadow-lg h-full flex flex-col">
            <div className="p-3 border-b border-gray-700">
                <h2 className="text-xl font-semibold text-amber-300">محرر النص</h2>
            </div>
            <textarea
                id="script-editor"
                dir="auto"
                value={scriptText}
                onChange={(e) => onTextUpdate(e.target.value)}
                placeholder="...اكتب النص هنا أو استخدم مساعد الذكاء الاصطناعي للبدء"
                className="w-full flex-grow p-4 bg-transparent text-gray-200 resize-none focus:outline-none text-lg leading-relaxed placeholder-gray-500"
                style={{ minHeight: '60vh' }}
            />
        </div>
    );
};