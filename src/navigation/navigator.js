import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SignupScreen from "../screens/signup";
import WelcomeScreen from "../screens/welcome";

const Stack = createNativeStackNavigator();

const Navigator = () => {
    return(
        <Stack.Navigator>
            <Stack.Screen
            name="SignUp"
            component={SignupScreen}
            />

            <Stack.Screen
            name="Welcome"
            component={WelcomeScreen}
            />
        </Stack.Navigator>
    );
};

export default Navigator;