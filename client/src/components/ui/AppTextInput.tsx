import { TextInput, type TextInputProps } from '@mantine/core';
import style from './FloatingInput.module.css';

export function AppTextInput({ classNames, ...props }: TextInputProps) {
    return (
        <TextInput
            {...props}
            classNames={{
                root: style.root,
                input: style.input,
                label: style.label,
                ...classNames,
            }}
        />
    );
}
