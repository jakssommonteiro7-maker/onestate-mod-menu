
import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  const [aim, setAim] = useState(true);
  const [chest, setChest] = useState(true);
  const [gold, setGold] = useState(true);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>ONESTATE</Text>
      <Text style={styles.subtitle}>MOD MENU</Text>
      <Text style={styles.edition}>JAKSSON EDITION</Text>

      <View style={styles.panel}>
        <Text style={styles.heading}>AIM CONTROL</Text>
        <Option title="Assistência de mira (demo)" value={aim} change={setAim}/>
        <Option title="Mira no peito (simulação)" value={chest} change={setChest}/>
      </View>

      <View style={styles.panel}>
        <Text style={styles.heading}>GOLD CONTROL</Text>
        <Option title="Moedas virtuais ilimitadas" value={gold} change={setGold}/>
        <Text style={styles.gold}>GOLD: {gold ? '∞' : '0'}</Text>
      </View>

      <Text style={styles.footer}>JAKSSON EDITION • DEMO</Text>
      <Text style={styles.note}>Demonstração independente. Não altera o jogo original.</Text>
    </ScrollView>
  );
}

function Option({ title, value, change }) {
  return (
    <View style={styles.option}>
      <Text style={styles.optionText}>{title}</Text>
      <Switch value={value} onValueChange={change}
        trackColor={{false:'#555',true:'#20C878'}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, backgroundColor:'#090909', padding:20},
  title: {color:'white',fontSize:36,fontWeight:'900',textAlign:'center',marginTop:50},
  subtitle: {color:'#FF3030',fontSize:27,fontWeight:'900',textAlign:'center'},
  edition: {color:'#20C878',textAlign:'center',letterSpacing:3,marginBottom:30},
  panel: {backgroundColor:'#191919',padding:20,borderRadius:15,borderWidth:1,borderColor:'#FF3030',marginBottom:20},
  heading: {color:'#FF3030',fontSize:20,fontWeight:'bold',marginBottom:15},
  option: {flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginVertical:14},
  optionText: {color:'white',fontSize:14,flex:1},
  gold: {color:'#F5C542',fontSize:32,fontWeight:'bold',textAlign:'center',marginTop:20},
  footer: {color:'#20C878',textAlign:'center',marginTop:25,fontWeight:'bold'},
  note: {color:'#888',textAlign:'center',marginTop:15,marginBottom:40}
});
