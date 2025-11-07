import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Pressable, Modal } from 'react-native';

export default function App() {
  const [pressed, SetPressed] = useState<boolean>(false)

  const handleClick = () => SetPressed(prev => !prev)

  return (
    <View style={styles.container}>
      {pressed ? (
        <Modal
          animationType="slide"
          transparent={true}
          visible={pressed}
          onRequestClose={handleClick}>
        <View style={styles.modal}>
          <View style={styles.modalBox}>
              <Text>This is modal...</Text>
              <Pressable
                onPress={handleClick}>
                <Text style={styles.Closetext}>Close</Text>
              </Pressable>
            </View>
          </View>
        </Modal>   
      ) : (
      <Pressable onPress={handleClick}>
        <Text>Show modal message</Text>
      </Pressable> 
      )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  Closetext: {
    marginTop: 15,
    fontWeight: "bold"
  },
  modalBox: {
    backgroundColor: '#fff',
    borderColor: '#000',
    borderWidth: 2,
    borderRadius: 4,
    padding: 20,
    minWidth: '70%',
    alignItems: 'center',
    minHeight: 150,
    justifyContent: "space-between"
    
  },
  modal: {
    flex: 1,
    borderColor:"#000000",
    borderRadius: 3,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  }
});
