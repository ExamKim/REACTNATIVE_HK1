import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../../App';
import { DRINKS } from '../data/Drinks';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store';
import { addToCart, removeFromCart } from '../store/CartSlice';
type Props=NativeStackScreenProps<RootStackParamList,"Detail">;

const DetailScreen = ({route}:Props) => {
    const {id}= route.params;
    const drink=DRINKS.find((d)=>d.id===id);
    const dispatch=useDispatch<AppDispatch>();
    const isInCart= useSelector((state:RootState)=>
      state.cart.items.some((item)=>item.id===id))
    if (!drink) return <Text> ko tim thay do uong</Text>
  return (
    <ScrollView style={styles.container}>
      <View>
        <Image source={{uri:drink.image}} style={styles.image}/>
        <Text style={styles.name}>{drink.name}</Text>
        <Text style={styles.category}>{drink.category}</Text>
        <Text style={styles.price}>{drink.price}</Text>
        <Text style={styles.rating}>⭐{drink.rating}</Text>
        <Text style={styles.status}>{drink.isAvailable?'Con ban': 'Het hang'}</Text>
      </View>
    <View>
      <TouchableOpacity style={{backgroundColor:'green', borderRadius:10, borderColor:'gray'}} onPress={()=>isInCart?dispatch(removeFromCart(id)):dispatch(addToCart(drink))}>
        <Text>{isInCart?'xoa khoi gio hang':'them vao gio hang'}</Text> 
      </TouchableOpacity>
    </View>
    </ScrollView>
  )
}

export default DetailScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image:{
    width:'100%',
    height:250

  },
  name:{

  },
  category:{

  },
  price:{

  },
  rating:{

  },
  status:{

  },
  // name:{

  // },
});