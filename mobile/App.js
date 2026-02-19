import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import Login from './src/screens/Login';
import Home from './src/screens/Home';
import Professores from './src/screens/Professores';
import Alunos from './src/screens/Alunos';
import CriarPost from './src/screens/CriarPost';
import EditarPost from './src/screens/EditarPost';
import CriarProfessor from './src/screens/CriarProfessor';
import CriarAluno from './src/screens/CriarAluno';
import EditarUsuario from './src/screens/EditarUsuario';
import Posts from './src/screens/Posts';
import VisualizarPost from './src/screens/VisualizarPost';

const Stack = createNativeStackNavigator();

function Routes() {
  const { signed, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {signed ? (
        <>
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Posts" component={Posts} />
          <Stack.Screen name="Professores" component={Professores} />
          <Stack.Screen name="Alunos" component={Alunos} />
          <Stack.Screen name="CriarPost" component={CriarPost} />
          <Stack.Screen name="EditarPost" component={EditarPost} />
          <Stack.Screen name="CriarProfessor" component={CriarProfessor} />
          <Stack.Screen name="CriarAluno" component={CriarAluno} />
          <Stack.Screen name="EditarUsuario" component={EditarUsuario} />
          <Stack.Screen name="VisualizarPost" component={VisualizarPost} />
        </>
      ) : (
        <Stack.Screen name="Login" component={Login} />
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Routes />
        <StatusBar style="auto" />
      </NavigationContainer>
    </AuthProvider>
  );
}
