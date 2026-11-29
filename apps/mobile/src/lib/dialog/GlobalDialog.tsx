import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from '@/components/ui/alert-dialog';
import { useDialogStore } from './dialogStore';
import { useWatermelonTheme } from '@/theme';
import { cn } from '@/lib/utils';
import { DialogButton, DialogType } from './types';

const iconConfigMap: Record<
  DialogType,
  {
    name: keyof typeof Ionicons.glyphMap;
    color: string;
    bgClass: string;
  }
> = {
  success: {
    name: 'checkmark-circle',
    color: '#10B981',
    bgClass: 'bg-emerald-500/15 border-emerald-500/30',
  },
  error: {
    name: 'alert-circle',
    color: '#F43F5E',
    bgClass: 'bg-rose-500/15 border-rose-500/30',
  },
  warning: {
    name: 'warning-outline',
    color: '#F59E0B',
    bgClass: 'bg-amber-500/15 border-amber-500/30',
  },
  confirm: {
    name: 'help-circle-outline',
    color: '#10B981',
    bgClass: 'bg-emerald-500/15 border-emerald-500/30',
  },
  info: {
    name: 'information-circle-outline',
    color: '#3B82F6',
    bgClass: 'bg-blue-500/15 border-blue-500/30',
  },
};

export function GlobalDialog() {
  const { isOpen, options, hide } = useDialogStore();
  const { isDark } = useWatermelonTheme();

  if (!isOpen) return null;

  const type = options.type || 'info';
  const iconConfig = iconConfigMap[type] || iconConfigMap.info;
  const buttons = options.buttons || [{ text: 'OK' }];

  const handleButtonPress = async (btn: DialogButton) => {
    if (btn.onPress) {
      try {
        await btn.onPress();
      } catch (err) {
        console.error('[GlobalDialog] Error in button callback:', err);
      }
    }
    useDialogStore.getState().hide();
  };

  return (
    <AlertDialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) hide();
      }}
    >
      <AlertDialogContent
        style={{
          backgroundColor: isDark ? '#141D2E' : '#FFFFFF',
          borderColor: isDark ? '#23324D' : '#E2E8F0',
        }}
        className="w-[90%] max-w-[340px] p-6 rounded-3xl border shadow-2xl items-center self-center"
      >
        {/* Visual Alert Icon Badge */}
        <View
          className={cn(
            'w-14 h-14 rounded-2xl border items-center justify-center mb-3',
            iconConfig.bgClass
          )}
        >
          <Ionicons
            name={iconConfig.name}
            size={28}
            color={iconConfig.color}
          />
        </View>

        <AlertDialogHeader className="items-center w-full">
          <AlertDialogTitle
            style={{ color: isDark ? '#FFFFFF' : '#0F172A' }}
            className="text-lg font-extrabold text-center tracking-tight mb-1"
          >
            {options.title}
          </AlertDialogTitle>
          {options.description ? (
            <AlertDialogDescription
              style={{ color: isDark ? '#94A3B8' : '#64748B' }}
              className="text-xs text-center leading-5 px-1"
            >
              {options.description}
            </AlertDialogDescription>
          ) : null}
        </AlertDialogHeader>

        <AlertDialogFooter className="w-full mt-4">
          {buttons.length === 1 ? (
            <Pressable
              onPress={() => handleButtonPress(buttons[0])}
              style={({ pressed }) => ({
                backgroundColor:
                  buttons[0].style === 'destructive'
                    ? pressed
                      ? '#E11D48'
                      : '#F43F5E'
                    : pressed
                    ? '#059669'
                    : '#10B981',
                transform: [{ scale: pressed ? 0.98 : 1 }],
              })}
              className="w-full h-11 rounded-2xl items-center justify-center"
            >
              <Text style={{ color: '#FFFFFF' }} className="text-xs font-bold">
                {buttons[0].text}
              </Text>
            </Pressable>
          ) : buttons.length === 2 ? (
            <View className="flex-row gap-2.5 w-full">
              {buttons.map((btn, idx) => {
                const isDestructive = btn.style === 'destructive';
                const isCancel = btn.style === 'cancel' || (!isDestructive && idx === 0);

                if (isCancel) {
                  return (
                    <Pressable
                      key={`${idx}-${btn.text}`}
                      onPress={() => handleButtonPress(btn)}
                      style={({ pressed }) => ({
                        backgroundColor: isDark
                          ? pressed
                            ? '#111827'
                            : '#090D16'
                          : pressed
                          ? '#E2E8F0'
                          : '#F1F5F9',
                        borderColor: isDark ? '#23324D' : '#E2E8F0',
                        borderWidth: 1,
                        transform: [{ scale: pressed ? 0.98 : 1 }],
                      })}
                      className="flex-1 h-11 rounded-2xl items-center justify-center"
                    >
                      <Text
                        style={{ color: isDark ? '#CBD5E1' : '#334155' }}
                        className="text-xs font-bold"
                      >
                        {btn.text}
                      </Text>
                    </Pressable>
                  );
                }

                return (
                  <Pressable
                    key={`${idx}-${btn.text}`}
                    onPress={() => handleButtonPress(btn)}
                    style={({ pressed }) => ({
                      backgroundColor: isDestructive
                        ? pressed
                          ? '#E11D48'
                          : '#F43F5E'
                        : pressed
                        ? '#059669'
                        : '#10B981',
                      transform: [{ scale: pressed ? 0.98 : 1 }],
                    })}
                    className="flex-1 h-11 rounded-2xl items-center justify-center"
                  >
                    <Text
                      style={{ color: '#FFFFFF' }}
                      className="text-xs font-bold"
                    >
                      {btn.text}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ) : (
            <View className="w-full gap-2">
              {buttons.map((btn, idx) => {
                const isDestructive = btn.style === 'destructive';
                const isCancel = btn.style === 'cancel';
                return (
                  <Pressable
                    key={`${idx}-${btn.text}`}
                    onPress={() => handleButtonPress(btn)}
                    style={({ pressed }) => ({
                      backgroundColor: isDestructive
                        ? pressed
                          ? '#E11D48'
                          : '#F43F5E'
                        : isCancel
                        ? isDark
                          ? '#090D16'
                          : '#F1F5F9'
                        : pressed
                        ? '#059669'
                        : '#10B981',
                      borderColor: isCancel
                        ? isDark
                          ? '#23324D'
                          : '#E2E8F0'
                        : 'transparent',
                      borderWidth: isCancel ? 1 : 0,
                      transform: [{ scale: pressed ? 0.98 : 1 }],
                    })}
                    className="w-full h-11 rounded-2xl items-center justify-center"
                  >
                    <Text
                      style={{
                        color: isCancel
                          ? isDark
                            ? '#CBD5E1'
                            : '#334155'
                          : '#FFFFFF',
                      }}
                      className="text-xs font-bold"
                    >
                      {btn.text}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
