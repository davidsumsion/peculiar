import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Link, Stack } from 'expo-router';
import { LucideIcon, MoonStarIcon, StarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { Image, type ImageStyle, View } from 'react-native';
import { Target, Timer, Recycle, Flag, ClipboardCheck, Tags, MousePointer, TrendingUp } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';

const LOGO = {
  light: require('@/assets/images/react-native-reusables-light.png'),
  dark: require('@/assets/images/react-native-reusables-dark.png'),
};

const SCREEN_OPTIONS = {
  title: 'React Native Reusables',
  headerTransparent: true,
  headerRight: () => <ThemeToggle />,
};

const IMAGE_STYLE: ImageStyle = {
  height: 76,
  width: 76,
};

type feature = {
  icon: LucideIcon;
  title: string;
  enabledKey: string;
}

const featureConfig: feature[] = [
  {
    icon: Target,
    title: "Life/Hobby Goals",
    enabledKey: "hobby"
  },
  {
      icon: Timer,
      title: "Duration Goal",
      enabledKey: "duration"
  },
  {
      icon: Recycle,
      title: "Swipe Count",
      enabledKey: "swipe"
  },
  {
      icon: ClipboardCheck,
      title: "Account",
      enabledKey: "account"
  },
  {
      icon: Tags,
      title: "Topic Recall",
      enabledKey: "topic"
  },
]

export default function Screen() {
  const { colorScheme } = useColorScheme();
  const [eFeats, setEFeats] = useState<Set<feature>>(new Set());
  const [aFeats, setAFeats] = useState<Set<feature>>(new Set());
  
  React.useEffect(() => {
    featureConfig.forEach(async (feature) => {
      const enabled = await AsyncStorage.getItem(feature.enabledKey);
      if (enabled) {
        setEFeats(prev => {
        const newSet = new Set(prev);
        if (![...newSet].some(f => f.enabledKey === feature.enabledKey)) {
          newSet.add(feature);
        }
        return newSet;
      });
      } else {
        setAFeats(prev => {
        const newSet = new Set(prev);
        if (![...newSet].some(f => f.enabledKey === feature.enabledKey)) {
          newSet.add(feature);
        }
        return newSet;
      });
      }
    }
  )
  }, []);

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <View className="flex-1  justify-center p-4">
        <Text variant="h2">What do you make an hour?</Text>
        <Text variant="p">How many hours have you worked for Meta?</Text>
        <Image source={LOGO[colorScheme ?? 'light']} style={IMAGE_STYLE} resizeMode="contain" />

        <Text variant="h4">Enabled Features</Text>
        <View className="flex-row flex-wrap p-4">
          {Array.from(eFeats).map((feature, index) => (
            <Button key={index} variant="outline" size="default">
              <Icon as={feature.icon} />
              <Text>{feature.title}</Text>
            </Button>
          ))}
        </View>
        <Text variant="h4">Available Features</Text>
        <View className="flex-row flex-wrap p-4">
          {Array.from(aFeats).map((feature, index) => (
            <Button key={index} variant="outline" size="default">
              <Icon as={feature.icon} />
              <Text>{feature.title}</Text>
            </Button>
          ))}
        </View>



        <View className="gap-2 p-4">
          <Text className="ios:text-foreground font-mono text-sm text-muted-foreground">
            1. Edit <Text variant="code">app/index.tsx</Text> to get started.
          </Text>
          <Text className="ios:text-foreground font-mono text-sm text-muted-foreground">
            2. Save to see your changes instantly.
          </Text>
        </View>
        <View className="flex-row gap-2">
          <Link href="https://reactnativereusables.com" asChild>
            <Button>
              <Text>Browse the Docs</Text>
            </Button>
          </Link>
          <Link href="https://github.com/founded-labs/react-native-reusables" asChild>
            <Button variant="ghost">
              <Text>Star the Repo</Text>
              <Icon as={StarIcon} />
            </Button>
          </Link>
        </View>
      </View>
    </>
  );
}

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <Button
      onPressIn={toggleColorScheme}
      size="icon"
      variant="ghost"
      className="ios:size-9 rounded-full web:mx-4">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5" />
    </Button>
  );
}
