import { View, Text, StyleSheet, ActivityIndicator, FlatList, TouchableOpacity, Switch, RefreshControl, TextInput } from 'react-native'
import React, { use, useCallback, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { Drink } from '../types/Types';
import { loadDrinks } from '../data/Drinks';
import DrinkCard from '../components/DrinkCard';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../store/CartSlice';

type Props=NativeStackScreenProps<RootStackParamList,"Home">;
export default function HomeScreen({navigation}:Props) {
    const [drinks,setDrinks]=useState<Drink[]>([]);
    const [loading,setLoading]=useState(true);
    const [isTile,setIsTile]=useState(false);
    const [selected,setSelected]=useState<string>('');
    const [refreshing,setRefreshing]=useState(false);
    const [search,setSearch]=useState('');
    const cartCount=useSelector(selectCartCount);
   //Tai du lieu lan dau
    useEffect(()=>{
        loadDrinks().then((data)=>{
            setDrinks(data);
            setLoading(false);
        });
    },[]);
    
    const handleSelect=useCallback(
        (id:string)=>{
            const target=drinks.find((item)=> item.id===id);
            if(target){
                setSelected(target.name);
                navigation.navigate("Detail",{id:target.id});
            }
        },[drinks,navigation]);
    // );
    //cau 2a
    // const renderItem=({item}:{item:Drink})=>(
    //     <DrinkCard drink={item} layout={isTile?"tile":"row"}/>       
    // );
      const refreshDrinks=useCallback(async()=>{
        setRefreshing(true);
        try{
          const data= await loadDrinks();
          setDrinks(data);
        }finally{
          setRefreshing(false);
        }
      },[])
    if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#1E3A8A" />
      </SafeAreaView>
    );
  }
  const filterSearch=drinks.filter((drinks)=>drinks.name.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <SafeAreaView style= {styles.container}>
        <View style={styles.header}>
            <Text style={styles.headerText} numberOfLines={1}>Cafe Menu</Text>
            <View style={{flex:1,flexDirection:'row'}}>
              <Text>Tim kiem nhanh: </Text>
              <TextInput style={styles.textinput} placeholder='Tim do uong'  value={search} onChangeText={setSearch}/>
              <TouchableOpacity style={{backgroundColor:'#6b7280', borderColor:'black 1px' , borderRadius:10,padding:5}} onPress={()=>setSearch('')}>
                <Text style={{color:'white'}}>Xoa</Text>
              </TouchableOpacity>
            </View>
            {selected!==""&&(
                <Text style={styles.selectedText}>Da Chon: {selected}</Text>
            )}
            <TouchableOpacity
                style={styles.layoutButton}
                onPress={refreshDrinks}
                  // disabled={refreshing}
            >
                <Text style={styles.layoutButtonText}>
                   Lam moi
                </Text>
            </TouchableOpacity>
            <View style={styles.switchRow} >
                <Text>Dạng lưới: </Text>
                <Switch value={isTile} onValueChange={setIsTile}/>
            </View>
            <TouchableOpacity
                style={styles.layoutButton}
                onPress={()=>{navigation.navigate('Cart')}}
                  // disabled={refreshing}
            >
                <Text style={styles.layoutButtonText}>
                   Gio hang {cartCount}
                </Text>
            </TouchableOpacity>
      </View>
      <FlatList
          refreshControl= {<RefreshControl refreshing={refreshing} onRefresh={refreshDrinks}/>}
          key={isTile ? "grid" : "list"}
          data={filterSearch}
          keyExtractor={(item)=>item.id}
          numColumns={isTile ? 2 : 1}
          columnWrapperStyle={isTile ? styles.columnWrapper : undefined}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text>Khogn tim thay do uong</Text>
          }
          renderItem={({item})=>(
          
            <DrinkCard
                  drink={item}
                  layout={isTile ? "tile" : "row"}
                  onSelect={handleSelect}
              />
          )}
      />
      
    </SafeAreaView>
  )
}
const styles= StyleSheet.create({
  textinput:{
    flex:1,
    height:20,
    borderWidth:1,
    borderColor:'#d1d5db',
    borderRadius:10,
    backgroundColor:'#f9fafb',
    paddingHorizontal:12,
    color:'#111827',
    fontSize:15
  },
  switchRow:{
    flex:1,
    flexDirection:'row',
  },
    container: {
    flex: 1,
    backgroundColor: '#fff',
    padding:16
  },
  center:{
    justifyContent:'center',
    flex:1,
    alignItems:'center'
  },
  header:{
    width:'100%',
    marginBottom:12
  },
  headerText:{
    fontSize:30,
    fontWeight:'bold',
    color:"blue",
  },
  selectedText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#059669',
    marginBottom: 10,
  },
  layoutButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#1d4ed8',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
  },
  layoutButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 16,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
})