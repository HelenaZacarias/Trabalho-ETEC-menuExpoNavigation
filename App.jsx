import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet } from 'react-native';
import Criaturas from './criaturas.jsx';
import Doninha from './doninha';
import Noiva from './noiva';
import Fosforo from './fosforo';
import Robo from './robo';
import Nanaue from './nanaue.jsx';
import Nina from './nina.jsx';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Componente com as abas visíveis
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#000',
          borderTopColor: '#222',
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#888',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Comando Criaturas') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Doninha') {
            iconName = focused ? 'bug' : 'bug-outline';
          } else if (route.name === 'A Noiva') {
            iconName = focused ? 'flower' : 'flower-outline';
          } else if (route.name === 'Dr. Fósforo') {
            iconName = focused ? 'skull' : 'skull-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Comando Criaturas" component={Criaturas} />
      <Tab.Screen name="Doninha" component={Doninha} />
      <Tab.Screen name="A Noiva" component={Noiva} />
      <Tab.Screen name="Dr. Fósforo" component={Fosforo} />
    </Tab.Navigator>
  );
}

// Navegação principal com Stack
export default function App() {
  return (
    <NavigationContainer style={styles.container}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Robô" component={Robo} />
        <Stack.Screen name="Nanaue" component={Nanaue} />
        <Stack.Screen name="Nina" component={Nina} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'red',
    flex: 1,
  },
  titulo: {
    color: '#FFF',
    fontSize: 60,
    fontWeight: '900',
    textAlign: 'center',
  },
  img: {
    width: 380,
    height: 380,
    resizeMode: 'contain',
    borderRadius: 250,
  },
});
