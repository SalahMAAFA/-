import React from 'react';
import { GroundingChunk } from '../../types';

interface ResultDisplayProps {
    result: string;
    sources?: GroundingChunk[];
    onActionClick: () => void;
    actionLabel: string;
}

const SourceLink: React.FC<{ source: GroundingChunk, index: number }> = ({ source, index }) => (
    <a
        href={source.web.uri}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-blue-400 hover:underline"
        title={source.web.title}
    >
        [{index + 1}] {new URL(source.web.uri).hostname}
    </a>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, sources, onActionClick, actionLabel }) => {
    // Basic markdown to HTML conversion for bold and lists
    const formatResult = (text: string) => {
        let formattedText = text
            .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-amber-300">$1</strong>')
            .replace(/\n/g, '<br />');

        // Handle numbered lists
        formattedText = formattedText.replace(/(\d+\.\s.*?(?=<br \/>|$))/g, '<p>$1</p>');
        // Handle bulleted lists
        formattedText = formattedText.replace(/(\*\s.*?(?=<br \/>|$))/g, '<p>$1</p>');
        
        return { __html: formattedText };
    };

    return (
        <div className="mt-4 flex flex-col gap-3 flex-grow overflow-hidden">
             <div className="p-3 bg-gray-900/70 rounded-md overflow-y-auto max-h-64" style={{ minHeight: '128px' }}>
                <div 
                    className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed"
                    dangerouslySetInnerHTML={formatResult(result)}
                />
            </div>

            {sources && sources.length > 0 && (
                <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase">المصادر</h4>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                        {sources.map((source, index) => (
                           <SourceLink key={source.web.uri} source={source} index={index} />
                        ))}
                    </div>
                </div>
            )}
           
            <button
                onClick={onActionClick}
                className="w-full px-4 py-2 bg-gray-600 text-white text-sm font-semibold rounded-md hover:bg-gray-500 transition-colors"
            >
                {actionLabel}
            </button>
        </div>
    );
};