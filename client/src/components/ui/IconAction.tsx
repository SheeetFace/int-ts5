import type { ReactNode } from 'react';
import { ActionIcon, Tooltip, type ActionIconProps } from '@mantine/core';

interface IconActionProps extends ActionIconProps {
  label: string;
  children: ReactNode;
}

export function IconAction({ label, children, ...props }: IconActionProps) {
  return (
    <Tooltip label={label}>
      <span style={{ display: 'inline-flex' }}>
        <ActionIcon variant="default" size="lg" {...props}>
          {children}
        </ActionIcon>
      </span>
    </Tooltip>
  );
}