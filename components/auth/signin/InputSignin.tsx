import { View, Text, TextInput, Pressable } from 'react-native'

import React from 'react'

import { Ionicons } from '@expo/vector-icons'

import { MotiView } from 'moti'

export default function InputSignin({
    email,
    password,
    showPassword,
    errors,
    isDark,
    setEmail,
    setPassword,
    setShowPassword,
    clearError,
    handleForgotPassword
}: InputSigninProps) {
    return (
        <View className='flex flex-col gap-4 pt-32'>
            <MotiView
                from={{ opacity: 0, translateX: -20 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ type: 'timing', duration: 500, delay: 600 }}
            >
                <View>
                    <View className={`border rounded-xl px-4 py-3 ${errors.email ? 'border-red-500' : isDark ? 'border-white/10' : 'border-border-primary'}`}>
                        <View className='flex-row items-center gap-3'>
                            <Ionicons name='mail-outline' size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
                            <TextInput
                                value={email}
                                onChangeText={(text) => {
                                    setEmail(text)
                                    clearError('email')
                                }}
                                placeholder='Email'
                                placeholderTextColor={isDark ? '#7A7A7A' : '#9CA3AF'}
                                keyboardType='email-address'
                                autoCapitalize='none'
                                autoCorrect={false}
                                className='text-primary flex-1'
                            />
                        </View>
                    </View>
                    {errors.email && (
                        <Text className='text-red-500 text-xs mt-1 ml-1'>{errors.email}</Text>
                    )}
                </View>
            </MotiView>

            <MotiView
                from={{ opacity: 0, translateX: -20 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ type: 'timing', duration: 500, delay: 700 }}
            >
                <View>
                    <View className={`border rounded-xl px-4 py-3 ${errors.password ? 'border-red-500' : isDark ? 'border-white/10' : 'border-border-primary'}`}>
                        <View className='flex-row items-center gap-3'>
                            <Ionicons name='lock-closed-outline' size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
                            <TextInput
                                value={password}
                                onChangeText={(text) => {
                                    setPassword(text)
                                    clearError('password')
                                }}
                                placeholder='Password'
                                placeholderTextColor={isDark ? '#7A7A7A' : '#9CA3AF'}
                                secureTextEntry={!showPassword}
                                className='text-primary flex-1'
                            />
                            <Pressable
                                onPress={() => setShowPassword(!showPassword)}
                                className='p-1'
                                accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                            >
                                <Ionicons
                                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                    size={20}
                                    color={isDark ? '#9CA3AF' : '#6B7280'}
                                />
                            </Pressable>
                        </View>
                    </View>
                    {errors.password && (
                        <Text className='text-red-500 text-xs mt-1 ml-1'>{errors.password}</Text>
                    )}
                </View>
            </MotiView>

            <MotiView
                from={{ opacity: 0, translateX: -20 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ type: 'timing', duration: 500, delay: 800 }}
            >
                <Pressable className='self-end mt-2' onPress={handleForgotPassword}>
                    <Text className='text-accent-blue-400 text-sm'>Lupa Kata Sandi?</Text>
                </Pressable>
            </MotiView>
        </View>
    )
}