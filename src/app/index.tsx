import { useState } from 'react';
import {
  StyleSheet, Text, TextInput,
  TouchableOpacity, View, SafeAreaView
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { SafeAreaProvider } from 'react-native-safe-area-context';


export default function App() {
  const [valor, setValor] = useState('');
  const [de, setDe] = useState('Celsius');
  const [para, setPara] = useState('Fahrenheit');
  const [resultado, setResultado] = useState('');

  const converter = () => {
    const num = parseFloat(valor);
    if (isNaN(num)) { setResultado('Valor inválido'); return; }

    // Converte tudo para Celsius primeiro
    let celsius;
    if (de === 'Celsius')    celsius = num;
    if (de === 'Fahrenheit') celsius = (num - 32) * 5 / 9;
    if (de === 'Kelvin')     celsius = num - 273.15;

    // Depois converte para a unidade de destino
    let final;
    if (para === 'Celsius')    final = celsius;
    if (para === 'Fahrenheit') final = celsius * 9 / 5 + 32;
    if (para === 'Kelvin')     final = celsius + 273.15;

    setResultado(`${final.toFixed(2)} °${para[0]}`);
  };

  const unidades = ['Celsius', 'Fahrenheit', 'Kelvin'];

  return (
    <SafeAreaProvider style={styles.container}>
      <Text style={styles.titulo}>Conversor de Temperatura</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o valor"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />

      <View style={styles.dropdownsRow}>
        <View style={styles.dropdownBox}>
          <Text style={styles.label}>De</Text>
          <View style={styles.pickerWrapper}>
            <Picker selectedValue={de} onValueChange={setDe}>
              {unidades.map(u => <Picker.Item key={u} label={u} value={u} />)}
            </Picker>
          </View>
        </View>

        <Text style={styles.seta}>→</Text>

        <View style={styles.dropdownBox}>
          <Text style={styles.label}>Para</Text>
          <View style={styles.pickerWrapper}>
            <Picker selectedValue={para} onValueChange={setPara}>
              {unidades.map(u => <Picker.Item key={u} label={u} value={u} />)}
            </Picker>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.botao} onPress={converter}>
        <Text style={styles.botaoTexto}>Converter</Text>
      </TouchableOpacity>

      {resultado !== '' && (
        <View style={styles.resultado}>
          <Text style={styles.resultadoTexto}>Resultado: {resultado}</Text>
        </View>
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: '#f0f4f8', alignItems: 'center', justifyContent: 'center', padding: 24 },
  titulo:         { fontSize: 24, fontWeight: 'bold', marginBottom: 32, color: '#1a1a2e' },
  input:          { width: '100%', backgroundColor: '#fff', borderRadius: 10, padding: 14, fontSize: 18, marginBottom: 24, borderWidth: 1, borderColor: '#ccc' },
  dropdownsRow:   { flexDirection: 'row', alignItems: 'center', width: '100%', marginBottom: 24 },
  dropdownBox:    { flex: 1 },
  label:          { fontSize: 14, fontWeight: '600', color: '#555', marginBottom: 4, textAlign: 'center' },
  pickerWrapper:  { backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#ccc', overflow: 'hidden' },
  seta:           { fontSize: 24, marginHorizontal: 8, color: '#4361ee', fontWeight: 'bold' },
  botao:          { width: '100%', backgroundColor: '#4361ee', borderRadius: 10, padding: 14, alignItems: 'center' },
  botaoTexto:     { color: '#fff', fontSize: 16, fontWeight: '600' },
  resultado:      { marginTop: 24, padding: 16, backgroundColor: '#fff', borderRadius: 10, width: '100%', alignItems: 'center' },
  resultadoTexto: { fontSize: 22, fontWeight: 'bold', color: '#4361ee' },
});