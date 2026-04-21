import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import MenuScreen from "../screens/MenuScreen";

import Teamwork from "../screens/Teamwork";
import ProjectDetails from "../screens/ProjectDetails";
import ProjectComponents from "../screens/ProjectComponents";
import Functionality from "../screens/Functionality";
import Evidences from "../screens/Evidences";
import Conclutions from "../screens/Conclutions";
import Credits from "../screens/Credits";

const Stack=createNativeStackNavigator();

export default function AppNavigator(){
    return(
        <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen
            name="HomeScreen"
            component={HomeScreen}
            options={{title:"Inicio"}}
            />

            <Stack.Screen
            name="MenuScreen"
            component={MenuScreen}
            options={{title:"Menu Principal"}}
            />

            <Stack.Screen
            name="Teamwork"
            component={Teamwork}
            options={{title:"Equipo"}}
            />

            <Stack.Screen
            name="ProjectDetails"
            component={ProjectDetails}
            options={{title:"Descripcion del proyecto"}}
            />

            <Stack.Screen
            name="ProjectComponents"
            component={ProjectComponents}
            options={{title:"Componentes del proyecto"}}
            />

            <Stack.Screen
            name="Functionality"
            component={Functionality}
            options={{title:"Funcionalidad"}}
            />

            <Stack.Screen
            name="Evidences"
            component={Evidences}
            options={{title:"Evidencias"}}
            />

            <Stack.Screen
            name="Conclutions"
            component={Conclutions}
            options={{title:"Concluciones"}}
            />

            <Stack.Screen
            name="Credits"
            component={Credits}
            options={{title:"Creditos"}}
            />

        </Stack.Navigator>
        </NavigationContainer>
    );
}