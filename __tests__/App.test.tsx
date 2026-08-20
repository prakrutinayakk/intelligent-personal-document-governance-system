/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';

jest.mock('react-native-gesture-handler', () => {
  const { View } = require('react-native');

  return {
    GestureHandlerRootView: ({
      children,
    }: {
      children: React.ReactNode;
    }) => <View>{children}</View>,
  };
});

jest.mock('react-native-safe-area-context', () => {
  const { View } = require('react-native');

  return {
    SafeAreaProvider: ({
      children,
    }: {
      children: React.ReactNode;
    }) => <View>{children}</View>,

    SafeAreaView: ({
      children,
    }: {
      children: React.ReactNode;
    }) => <View>{children}</View>,

    useSafeAreaInsets: () => ({
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    }),
  };
});

jest.mock(
  'react-native-vector-icons/MaterialCommunityIcons',
  () => {
    const { View } = require('react-native');

    return () => <View />;
  },
);

jest.mock('@react-navigation/native', () => {
  return {
    NavigationContainer: ({
      children,
    }: {
      children: React.ReactNode;
    }) => <>{children}</>,
  };
});

jest.mock('@react-navigation/native-stack', () => {
  return {
    createNativeStackNavigator: () => ({
      Navigator: ({
        children,
      }: {
        children: React.ReactNode;
      }) => <>{children}</>,

      Screen: () => null,
    }),
  };
});

test('renders correctly', async () => {
  const App = require('../App').default;

  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});