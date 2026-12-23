import type { MouseEventHandler, ReactNode } from 'react';
import { ActionIcon, Tooltip } from '@mantine/core';

interface IconActionProps {
  label: string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
}

export function IconAction({ label, disabled, onClick, children }: IconActionProps) {
  return (
    <Tooltip label={label}>
      <span style={{ display: 'inline-flex' }}>
        <ActionIcon variant="default" size="lg" disabled={disabled} onClick={onClick}>
          {children}
        </ActionIcon>
      </span>
    </Tooltip>
  );
}