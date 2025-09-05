import { createStackNavigator } from '@react-navigation/stack';
import { Splash } from '../views/splash';

 const Stack = createStackNavigator();

 export const StackNavigation = () => {
    return (
       <Stack.Navigator
         screenOptions={{headerShown: false}}
      >
         <Stack.Screen name="Splash" component={Splash} />
       </Stack.Navigator>
    );
 };