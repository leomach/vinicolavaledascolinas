"use client";

import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import "@blocknote/core/fonts/inter.css";
import { Block } from "@blocknote/core";
import { useState } from "react";

interface NewsEditorProps {
  initialContent?: Block[];
  onChange: (content: Block[]) => void;
}

export default function NewsEditor({ initialContent, onChange }: NewsEditorProps) {
  // Capture initialContent once on mount using useState
  const [initialBlocks] = useState<Block[] | undefined>(() => {
    if (initialContent && initialContent.length > 0) {
      return initialContent;
    }
    return undefined;
  });

  const editor = useCreateBlockNote({
    initialContent: initialBlocks,
  });

  return (
    <div className="border border-gray-300 rounded-lg min-h-[400px] bg-white">
      <BlockNoteView 
        editor={editor} 
        onChange={() => {
          onChange(editor.document);
        }}
        theme="light"
      />
    </div>
  );
}
