import { PasswordInput, type PasswordInputProps } from '@mantine/core';
import style from './FloatingInput.module.css';

export function AppPasswordInput({ classNames, ...props }: PasswordInputProps) {
    return (
        <PasswordInput
            {...props}
            classNames={{
                root: style.root,
                input: style.input,
                innerInput: style.innerInput,
                label: style.label,
                ...classNames,
            }}
        />
    );
}
