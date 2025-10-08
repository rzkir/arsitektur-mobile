import React from 'react'

import { View, Text, TextInput, Pressable } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { MotiView } from 'moti'

import { useTheme } from '@/context/ThemeProvider'

export default function InputSignup({
    displayName,
    email,
    phone,
    password,
    confirmPassword,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    errors,
    updateField
}: InputSignupProps) {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    return (
        <View className='flex flex-col gap-4 pt-10'>
            <MotiView
                from={{ opacity: 0, translateX: -20 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ type: 'timing', duration: 500, delay: 400 }}
            >
                <View>
                    <View className={`border rounded-xl px-4 py-3 ${errors.displayName ? 'border-red-500' : isDark ? 'border-white/10' : 'border-border-primary'}`}>
                        <View className='flex-row items-center gap-3'>
                            <Ionicons name='person-outline' size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
                            <TextInput
                                value={displayName}
                                onChangeText={(text) => updateField('displayName', text)}
                                placeholder='Nama'
                                placeholderTextColor={isDark ? '#7A7A7A' : '#9CA3AF'}
                                autoCapitalize='none'
                                autoCorrect={false}
                                className='text-primary flex-1'
                            />
                        </View>
                    </View>
                    {errors.displayName && (
                        <Text className='text-red-500 text-xs mt-1 ml-1'>{errors.displayName}</Text>
                    )}
                </View>
            </MotiView>

            <MotiView
                from={{ opacity: 0, translateX: -20 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ type: 'timing', duration: 500, delay: 500 }}
            >
                <View>
                    <View className={`border rounded-xl px-4 py-3 ${errors.email ? 'border-red-500' : isDark ? 'border-white/10' : 'border-border-primary'}`}>
                        <View className='flex-row items-center gap-3'>
                            <Ionicons name='mail-outline' size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
                            <TextInput
                                value={email}
                                onChangeText={(text) => updateField('email', text)}
                                placeholder='Email Anda'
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
                transition={{ type: 'timing', duration: 500, delay: 600 }}
            >
                <View>
                    <View className={`border rounded-xl px-4 py-3 ${errors.phone ? 'border-red-500' : isDark ? 'border-white/10' : 'border-border-primary'}`}>
                        <View className='flex-row items-center gap-3'>
                            <Ionicons name='call-outline' size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
                            <TextInput
                                value={phone}
                                onChangeText={(text) => updateField('phone', text)}
                                placeholder='Nomor Telepon (Opsional)'
                                placeholderTextColor={isDark ? '#7A7A7A' : '#9CA3AF'}
                                keyboardType='phone-pad'
                                className='text-primary flex-1'
                            />
                        </View>
                    </View>
                    {errors.phone && (
                        <Text className='text-red-500 text-xs mt-1 ml-1'>{errors.phone}</Text>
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
                                onChangeText={(text) => updateField('password', text)}
                                placeholder='Kata Sandi'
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
                <View>
                    <View className={`border rounded-xl px-4 py-3 ${errors.confirmPassword ? 'border-red-500' : isDark ? 'border-white/10' : 'border-border-primary'}`}>
                        <View className='flex-row items-center gap-3'>
                            <Ionicons name='lock-closed-outline' size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
                            <TextInput
                                value={confirmPassword}
                                onChangeText={(text) => updateField('confirmPassword', text)}
                                placeholder='Konfirmasi Kata Sandi'
                                placeholderTextColor={isDark ? '#7A7A7A' : '#9CA3AF'}
                                secureTextEntry={!showConfirmPassword}
                                className='text-primary flex-1'
                            />
                            <Pressable
                                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                className='p-1'
                                accessibilityLabel={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                            >
                                <Ionicons
                                    name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                                    size={20}
                                    color={isDark ? '#9CA3AF' : '#6B7280'}
                                />
                            </Pressable>
                        </View>
                    </View>
                    {errors.confirmPassword && (
                        <Text className='text-red-500 text-xs mt-1 ml-1'>{errors.confirmPassword}</Text>
                    )}
                </View>
            </MotiView>
        </View>
    )
}