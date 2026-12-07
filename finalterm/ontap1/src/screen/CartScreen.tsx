import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux'
import { CartState, selectCartTotal } from '../store/CartSlice'
import { formarPrice } from '../components/DrinkCard'

const CartScreen = () => {
  const items=useSelector((s:{cart:CartState})=>s.cart.items);
  const total=useSelector(selectCartTotal);
  return (
    <View>
      <FlatList data={items}
      keyExtractor={(item)=>item.id}
      renderItem={({item})=>(
        <View style={{marginBottom:15}}>
          <Text>{item.name}</Text>
          <Text>{item.price}</Text>
        </View>
      )}
      ListEmptyComponent={
        <Text>
          Gio hang trong
        </Text>
      }/>
      <Text >Total: {formarPrice(total)}</Text>
    </View>
  );
}

export default CartScreen

const styles = StyleSheet.create({})