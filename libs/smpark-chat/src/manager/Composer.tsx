import { useLayoutEffect } from 'react';

import { MAX_TEXT_LENGTH } from '../core';

import { Icon } from './icons';

import type { KeyboardEvent, RefObject } from 'react';

type ComposerProps = {
  inputRef: RefObject<HTMLTextAreaElement | null>;
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
};

export const Composer = ({ inputRef, value, onChange, onSend }: ComposerProps) => {
  // 쓴 만큼 칸이 자란다(최대 높이는 CSS)
  useLayoutEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    input.style.height = 'auto';
    input.style.height = `${input.scrollHeight}px`;
  }, [inputRef, value]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Enter' || event.shiftKey) return;
    // 한글을 조합하는 중의 Enter는 글자를 끝맺는 것이다. 여기서 보내면 마지막 글자가 한 번 더 남는다
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    onSend();
  };

  return (
    <form
      className='smpChat__dialog__footer'
      onSubmit={(event) => {
        event.preventDefault();
        onSend();
        inputRef.current?.focus();
      }}
    >
      <div className='smpChat__dialog__msgBox'>
        <textarea
          ref={inputRef}
          rows={1}
          value={value}
          maxLength={MAX_TEXT_LENGTH}
          placeholder='메시지 쓰기'
          aria-label='메시지'
          enterKeyHint='send'
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
        />
        <button
          type='submit'
          className='smpChat__dialog__sendImg'
          aria-label='보내기'
          disabled={!value.trim()}
        >
          <Icon name='send' />
        </button>
      </div>
    </form>
  );
};
