import { TermButton } from '@/entities/glossary';

import type { Piece } from '../lib/parseText';

const CODE =
  'break-words rounded-sm border border-border/60 bg-surface-2 px-1.5 py-0.5 font-inconsolata text-[0.95em]';

export const NoteText = ({ pieces }: { pieces: Piece[] }) =>
  pieces.map((piece, index) => {
    const key = `${piece.kind}-${index}`;
    if (piece.kind === 'strong') {
      return (
        <strong key={key} className='font-bold text-text'>
          <NoteText pieces={piece.pieces} />
        </strong>
      );
    }
    if (piece.kind === 'code') {
      return (
        <code key={key} className={CODE}>
          {piece.text}
        </code>
      );
    }
    if (piece.kind === 'term') {
      return (
        <TermButton key={key} entry={piece.entry}>
          {piece.text}
        </TermButton>
      );
    }
    return piece.text;
  });
