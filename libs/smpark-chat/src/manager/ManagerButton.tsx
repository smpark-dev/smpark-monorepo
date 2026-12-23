import '../styles/theme.css';

import { needsReply } from '../core';

import { Count } from './Count';
import { Icon } from './icons';
import { useChatState } from './useChatState';

import type { Manager } from '../core';
import type { CSSProperties, MouseEvent } from 'react';

type ManagerButtonProps = {
  manager: Manager;
  /** 상담 화면의 주소 */
  href: string;
  /** 페이지를 새로 받지 않고 옮기려면 여기서 preventDefault를 부른다 */
  onClick?: (event: MouseEvent) => void;
  offset?: number;
};

/** 사이트를 둘러보는 주인에게, 답을 기다리는 사람이 몇 명인지 보여 준다 */
export const ManagerButton = ({ manager, href, onClick, offset = 24 }: ManagerButtonProps) => {
  const waiting = useChatState(manager).rooms.filter(needsReply).length;
  return (
    <div className='smpChat' style={{ '--_offset': `${offset}px` } as CSSProperties}>
      <a className='smpChatIcon' href={href} onClick={onClick}>
        <Icon name='chat' />
        <span className='smpChat__icon__label'>상담</span>
        {waiting > 0 && <Count value={waiting} label={`, 답할 것 ${waiting}개`} />}
      </a>
      <span className='smpChat__hidden' role='status'>
        {waiting > 0 && `답을 기다리는 대화 ${waiting}개`}
      </span>
    </div>
  );
};
