import Icons from "@expo/vector-icons/Feather";
import { DefaultScreenOptions } from "@style/theme";
import { Tabs } from "expo-router";

const TabLayout = () => {
  return (
    <Tabs screenOptions={DefaultScreenOptions} initialRouteName="home">
      <Tabs.Screen
        name="leaderboard"
        options={{
          title: "Leaderboard",
          tabBarIcon: ({ color, size }) => <Icons size={size} name="award" color={color} />,
        }}
      />
      <Tabs.Screen
        name="home"
        options={{
          title: "Quizzes",
          tabBarIcon: ({ color, size }) => <Icons size={size} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => <Icons size={size} name="settings" color={color} />,
        }}
      />
    </Tabs>
  );
};

export default TabLayout;