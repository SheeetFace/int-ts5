import { Box, Center, Flex, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { AppHeader } from './AppHeader';
import authBg from '../../assets/auth-bg.avif';

import type { ReactNode } from 'react';

interface AuthLayoutProps {
    heading: string;
    lead: string;
    children: ReactNode;
    footer?: ReactNode;
}

export function AuthLayout({ heading, lead, children, footer }: AuthLayoutProps) {
    return (
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing={0} mih="100dvh" w="100%" bg="white">
            <Flex direction="column" p={{ base: 'lg', sm: 'xl' }}>
                <Box pt="xs" pl={{ base: 0, sm: 'md' }}>
                    <AppHeader />
                </Box>

                <Center my="auto" py="xl">
                    <Stack w="min(380px, 100%)" gap="lg">
                        <Stack gap={4}>
                            <Text c="dimmed" size="sm">
                                {lead}
                            </Text>
                            <Title order={3} fw={600}>
                                {heading}
                            </Title>
                        </Stack>
                        {children}
                    </Stack>
                </Center>

                {footer && (
                    <Box pb="xs" px={{ base: 0, sm: 'md' }}>
                        {footer}
                    </Box>
                )}
            </Flex>

            <Box
                visibleFrom="md"
                style={{
                    backgroundImage: `url(${authBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            />
        </SimpleGrid>
    );
}
