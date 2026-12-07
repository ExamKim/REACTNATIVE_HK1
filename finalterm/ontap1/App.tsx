import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import HomeScreen from './src/screen/HomeScreen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import DetailScreen from './src/screen/DetailScreen';
import { Provider } from 'react-redux';
import { store } from './src/store';
import CartScreen from './src/screen/CartScreen';
export type RootStackParamList={
    Home:undefined;
    Detail:{id:string};
    Cart:undefined;
    StudentInfomation:undefined;
}


const Stack= createNativeStackNavigator<RootStackParamList>();
export default function App() {
  return (
    <SafeAreaProvider style={styles.container}>
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName='Home'>
            <Stack.Screen name='Home' component={HomeScreen} options={{headerShown:false}}/>
            <Stack.Screen name='Cart' component={CartScreen} options={{title:"Gio hang"}}/>
            <Stack.Screen name='Detail' component={DetailScreen} options={{title:"Chi tiet"}}/>
            {/* <Stack.Screen name='StudentInfomation' component={StudentInfomation} options={{title:"Thong tin sinh vien"}}/> */}
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
