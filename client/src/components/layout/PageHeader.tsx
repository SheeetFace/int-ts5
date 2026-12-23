import type { ReactNode } from 'react';
import { Group, Title } from '@mantine/core';

interface PageHeaderProps {
  title: string;
  right?: ReactNode;
}

export function PageHeader({ title, right }: PageHeaderProps) {
  return (
    <Group justify="space-between" align="center">
      <Title order={3}>{title}</Title>
      {right}
    </Group>
  );
}