import { useTheme } from "@/contexts/ThemeContext";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";

export default function BottomTabsLayout() {
  const {colors} = useTheme();
  
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.icon.primary, tabBarInactiveTintColor: colors.icon.secondary, sceneStyle: { backgroundColor: colors.background.primary} }}>
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({color, size}) => <MaterialIcons name="home" size={size} color={color}/>
        }}
      />
      <Tabs.Screen
        name="ads"
        options={{
          animation: 'shift',
          tabBarLabel: 'Sell',
          tabBarIcon: ({color, size}) => <MaterialIcons name="add" size={size} color={color}/>
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarLabel: 'Account',
          tabBarIcon: ({color, size}) => <MaterialIcons name="person" size={size} color={color}/>
        }}
      />
    </Tabs>
  )
}