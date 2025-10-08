import React, { useRef } from 'react';
import { Keyboard, TextInput, View } from 'react-native';

interface OtpInputProps {
    value: string;
    onChange: (v: string) => void;
    length?: number;
}

export default function OtpInput({ value, onChange, length = 6 }: OtpInputProps) {
    const inputs = Array.from({ length });
    const refs = useRef<(TextInput | null)[]>([]);

    const handleChange = (text: string, idx: number) => {
        let newValue = value.split('');
        if (text.length > 1) {
            // Paste case
            newValue = text.split('').slice(0, length);
            onChange(newValue.join(''));
            Keyboard.dismiss();
            return;
        }
        if (text) {
            newValue[idx] = text;
            onChange(newValue.join('').slice(0, length));
            if (idx < length - 1) refs.current[idx + 1]?.focus();
        } else {
            newValue[idx] = '';
            onChange(newValue.join(''));
        }
    };

    const handleKeyPress = (e: any, idx: number) => {
        if (e.nativeEvent.key === 'Backspace' && !value[idx] && idx > 0) {
            refs.current[idx - 1]?.focus();
        }
    };

    return (
        <View className="flex-row justify-center mb-8 gap-3">
            {inputs.map((_, idx) => (
                <TextInput
                    key={idx}
                    ref={ref => { refs.current[idx] = ref; }}
                    value={value[idx] || ''}
                    onChangeText={text => handleChange(text, idx)}
                    onKeyPress={e => handleKeyPress(e, idx)}
                    keyboardType="number-pad"
                    maxLength={1}
                    className={`w-11 h-14 rounded-xl bg-card text-primary text-2xl text-center border-2 mx-0.5 ${value[idx] ? 'border-accent-blue-600' : 'border-card-border'} ${idx === value.length ? 'border-accent-blue-600' : ''}`}
                    selectionColor="var(--accent-blue-600)"
                    autoFocus={idx === 0}
                    returnKeyType="done"
                />
            ))}
        </View>
    );
}