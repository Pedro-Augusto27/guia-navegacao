import React from "react";
import { 
  Text, 
  View, 
  StyleSheet, 
  Platform 
} from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { RootStackParamList, TabParamList } from './types/navigation';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './screens/Login';
import Home from './screens/Home';
import Perfil from './screens/Perfil';
import Detalhes from './screens/Detalhes';
import { Background } from "@react-navigation/elements";

const Tab = createBottomTabNavigator<RootStackParamList>();
const Stack = createNativeStackNavigator<TabParamList>();

type TabIconProps = {
  emoji: string;
  label: string;
  focused: boolean;
};

function TabIcon({ emoji, label, focused}: TabIconProps) {
  return (
    <View style={[tabStyles.iconWrap, focused && tabStyles.iconWrapActive]}>
      <Text style={tabStyles.emoji}>{emoji}</Text>
      {focused && <Text style={tabStyles.label}>{label}</Text>}
    </View>
  );
};



const tabStyles = StyleSheet.create({
  iconWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    gap: 8,
  },

  iconWrapActive: {
    backgroundColor: '#3D2314',
  },

  emoji: {
    fontSize: 26,
  },

  label: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
});

function TabNavigator({route}: any) {
  const usuario = route?.params?.usuario || {};
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 0,
          borderTopColor: '#EDE0D4',
          height: 
        },
      }}
      >
        <Tab.Screen
          name="Explorador"
          component={Home}
          height={20}
          initialParams={{usuario}}
          options={{
            tabBarIcon({focused}) => (
              <TabIcon emoji="🔍" label="Explorador" focused={focused} />
            ),
          }}
        />
        <Tab.Screen
          name="Perfil"
          component={Perfil}
          height={20}
          initialParams={{usuario}}
          options={{
            tabBarIcon({focused}) => (
              <TabIcon emoji="👤" label="Perfil" focused={focused} />
            ),
          }}
        />
      </Tab.Navigator>
  );
}
export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen 
        name="PetDetalhes"
        component={Detalhes} 
        options={{ 
          headerShown: true,
          headerTitle: '',
          headerStyle: {backgroundColor: '#FDF6EE'},
          headerShadowVisible: false,
          headerTintColor: '#3D2314',
          }} 
          />
    </Stack.Navigator>
  );
}