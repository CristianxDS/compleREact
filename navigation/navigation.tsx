import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import homeScreen from "../screens/homeScreen";
import myloginScreens from "../auth/myloginScreens";
import ordenesScreens from "../screens/ordenesScreens";
import pedidosScreens from "../screens/pedidosScreens";
import menusScreens from "../screens/menusScreens";

const Mystack=createStackNavigator();
const MyTabs=createBottomTabNavigator();

export default function MyStack(){
    return(
        <NavigationContainer>
            <Mystack.Navigator>
                <Mystack.Screen name="Home" component={homeScreen}/>
                <Mystack.Screen name="Login" component={myloginScreens}/>
                <Mystack.Screen name='Menus' component={menusScreens}/>
                <Mystack.Screen name="MyTabs" component={Mytab}/>
            </Mystack.Navigator>
        </NavigationContainer>
    );
}

function Mytab(){
    return(
        <MyTabs.Navigator>
            <MyTabs.Screen name="Ordenes" component={ordenesScreens}/>
            <MyTabs.Screen name="Pedidos" component={pedidosScreens}/>
        </MyTabs.Navigator>
    );

}