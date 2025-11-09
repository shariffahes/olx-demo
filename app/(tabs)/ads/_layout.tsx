import { CustomHeader } from "@/components/ui/core/CustomHeader";
import { useTheme } from "@/contexts";
import { Stack } from "expo-router";

export default function AdsLayout() {
  const {colors} = useTheme();
  return (
    <Stack
      screenOptions={
        {
          headerShown: true,
          contentStyle: { backgroundColor: colors.background.primary },
          header: (props) => {
            //@ts-ignore
            return <CustomHeader isSheet={props.options.animation === 'slide_from_bottom'} goBack={props.navigation.goBack} title={props.route.params?.name ?? props.options.headerTitle as string ?? props.route.name }/>
          }
        }
      }
    >
      <Stack.Screen
        name="index"
        options={{
          headerTitle: 'What are you offerring ?',
          animation: 'slide_from_bottom',
          animationDuration: 2000
          }}
      />
      <Stack.Screen
        name="create"
        options={{
          headerTitle: 'Ad Details',
        }}
      />
    </Stack>
  )
} 