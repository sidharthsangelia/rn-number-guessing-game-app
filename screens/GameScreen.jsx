import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Title from '../components/Title';

export default function GameScreen() {
  return (
    <View style={styles.screen}>
      <Title>Opponent's Guess</Title>
      <View>
        <Text>Higher or Lower?</Text>
      </View>
      <View> </View>
    </View>
  )
}

const styles = StyleSheet.create({
 screen:{
    flex: 1,
    padding: 30,

 },
 title:{
    fontSize: 26,
    fontWeight:'bold',
    color: '#ddb52f',
    textAlign:'center',
    borderWidth: 2,
    borderColor:'#ddb52f',
    padding: 12

 }
});
