import { useState } from 'react';
import { Button, Stack, Text } from '@mantine/core';
import { register } from '../../api/auth';
import { useMutation } from '@tanstack/react-query';
import { AppTextInput } from '../ui/AppTextInput';
import { AppPasswordInput } from '../ui/AppPasswordInput';
import { IconUser, IconMail } from '@tabler/icons-react';

import type { SubmitEvent } from 'react';

export function RegisterForm() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { mutate, isPending, isSuccess, isError, data, error } = useMutation({ mutationFn: register });

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        mutate(
            { name, email, password },
            {
                onSuccess: () => {
                    setName('');
                    setEmail('');
                    setPassword('');
                },
            },
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            <Stack gap="md">

                <AppTextInput
                    label="Name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.currentTarget.value)}
                    rightSection={<IconUser size={18} stroke={1.5} />}
                    rightSectionPointerEvents="none"
                    required
                />

                <AppTextInput
                    label="E-mail"
                    placeholder="yourmail123@example.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.currentTarget.value)}
                    rightSection={<IconMail size={18} stroke={1.5} />}
                    rightSectionPointerEvents="none"
                    required
                />

                <AppPasswordInput
                    label="Password"
                    placeholder="******"
                    value={password}
                    onChange={(e) => setPassword(e.currentTarget.value)}
                    required
                />
                <Button type="submit" fullWidth loading={isPending}>
                    Create account
                </Button>
                {isSuccess && (
                    <Text size="sm" c="green">Account created: {data?.email}</Text>
                )}
                {isError && (
                    <Text size="sm" c="red">{error.message}</Text>
                )}
            </Stack>
        </form>
    );
}