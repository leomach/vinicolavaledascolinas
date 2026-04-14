"use client";

import { Block } from "@blocknote/core";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import "@blocknote/core/fonts/inter.css";

interface BlockNoteViewerProps {
  initialContent: Block[];
}

export default function BlockNoteViewer({ initialContent }: BlockNoteViewerProps) {
  const editor = useCreateBlockNote({
    initialContent: initialContent,
  });

  return (
    <BlockNoteView 
      editor={editor} 
      editable={false} 
      theme="light" 
    />
  );
}
