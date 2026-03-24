import { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
const [count, setCount] = useState(0);
  const [mensagem, setMensagem] = useState("");

  function handleAddCount(){
    const newCount = Math.min(count + 1, 10);
    setCount(newCount);
    if (newCount === 10) {
      setMensagem("Você Clicou muitas Vezes");
    } else {
      setMensagem("");
    }
  }
  //esse aqui tira a mensagem quando não está no 10 ou -10
  function handleRemoveCount(){
    const newCount = Math.max(count - 1, -10);
    setCount(newCount);
    if (newCount === -10) {
      setMensagem("Você Clicou muitas Vezes");
    } else {
      setMensagem("");
    }
  }
  function handleResetar() {
    setCount(0);
    setMensagem("");
  }


  return (
    <View style={styles.container}>
      <Text style={{fontSize: 22, color: "#000"}}>Contador React</Text>
    

        {count < 0 ? (

          <Text style={{ color: "#FF0000", fontSize: 22 }}>{count}</Text>
      ) : (
        <Text style={{color: "#00FF00", fontSize: 22}}>{count}</Text>

      )}
      <View style={styles.button}>
        <Button title='Somar +1' onPress={handleAddCount}/>
        <Button title='Somar -1' onPress={handleRemoveCount}/>
        <Button title='Resetar' onPress={handleResetar}/>
      </View>

      <Text style={{fontSize: 18, color:"#000"}}>{mensagem}</Text>
      <Text style={{fontSize: 18, color:"#000"}}>Feito: Eduarda S. Teixeira 3° DS </Text>
    </View>
   
  );
}

 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: '#fceeff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5
  },
  contador: {
        

  },
  button: {
    width: 100,
    borderRadius: 50,
    paddingBottom: 10,
    gap: 5
  }
});