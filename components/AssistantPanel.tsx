import React, { useState } from 'react';
import { AiTool } from '../types';
import { InspirationTool } from './InspirationTool';
import { QuickEditTool } from './QuickEditTool';
import { DeepDiveTool } from './DeepDiveTool';

interface AssistantPanelProps {
    scriptText: string;
    onTextUpdate: (newText: string) => void;
    onInsertText: (textToInsert: string) => void;
}

const ToolButton = ({ label, icon, isActive, onClick }: { label: string; icon: string; isActive: boolean; onClick: () => void }) => (
    <button
        onClick={onClick}
        className={`flex-1 p-3 text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2 ${
            isActive ? 'bg-amber-500 text-gray-900' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
        }`}
    >
        <span className="text-lg">{icon}</span>
        {label}
    </button>
);

export const AssistantPanel: React.FC<AssistantPanelProps> = ({ scriptText, onTextUpdate, onInsertText }) => {
    const [activeTool, setActiveTool] = useState<AiTool>(AiTool.INSPIRATION);

    const renderActiveTool = () => {
        switch (activeTool) {
            case AiTool.INSPIRATION:
                return <InspirationTool onInsertText={onInsertText} />;
            case AiTool.QUICK_EDIT:
                return <QuickEditTool scriptText={scriptText} onTextUpdate={onTextUpdate} />;
            case AiTool.DEEP_DIVE:
                return <DeepDiveTool onInsertText={onInsertText} />;
            default:
                return null;
        }
    };

    return (
        <div className="bg-gray-800/50 rounded-lg shadow-lg flex flex-col h-full">
            <div className="p-3 border-b border-gray-700">
                <h2 className="text-xl font-semibold text-center text-amber-300">المساعد الإبداعي</h2>
            </div>
            <div className="flex rounded-t-lg overflow-hidden">
                <ToolButton label="إلهام" icon="💡" isActive={activeTool === AiTool.INSPIRATION} onClick={() => setActiveTool(AiTool.INSPIRATION)} />
                <ToolButton label="تعديل سريع" icon="✏️" isActive={activeTool === AiTool.QUICK_EDIT} onClick={() => setActiveTool(AiTool.QUICK_EDIT)} />
                <ToolButton label="كتابة متعمقة" icon="🧠" isActive={activeTool === AiTool.DEEP_DIVE} onClick={() => setActiveTool(AiTool.DEEP_DIVE)} />
            </div>
            <div className="p-4 flex-grow">
                {renderActiveTool()}
            </div>
        </div>
    );
};