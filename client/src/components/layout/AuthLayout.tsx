import type { ReactNode } from 'react';
import { Center, Paper, Stack, Text, Title } from '@mantine/core';

interface AuthLayoutProps {
    heading: string;
    lead: string;
    children: ReactNode;
}

export function AuthLayout({ heading, lead, children }: AuthLayoutProps) {
    return (
        <Center style={{ flex: 1 }} p="md">
            <Paper p="xl" w="min(420px, 100%)">
                <Stack gap="lg">
                    <Stack gap={4}>
                        <Text c="dimmed" size="sm">{lead}</Text>
                        <Title order={3} fw={600}>
                            {heading}
                        </Title>
                    </Stack>
                    {children}
                </Stack>
            </Paper>
        </Center>
    );
}