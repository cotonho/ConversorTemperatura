# Conversor de Temperatura

Aplicativo mobile desenvolvido com React Native e Expo como parte da disciplina de Programação para Dispositivos Móveis do curso de Ciência da Computação — UNIPAC Barbacena.

## Sobre o App

O Conversor de Temperatura permite converter valores entre as unidades **Celsius**, **Fahrenheit** e **Kelvin** de forma simples e intuitiva. O usuário seleciona a unidade de origem e de destino por meio de dois dropdowns, digita o valor e obtém o resultado instantaneamente.

## Funcionalidades

- Conversão entre Celsius, Fahrenheit e Kelvin em qualquer combinação
- Seleção de unidades via Picker (dropdown nativo)
- Validação de entrada para valores não numéricos
- Interface limpa e responsiva

## Tecnologias

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [@react-native-picker/picker](https://github.com/react-native-picker/picker)
- [EAS Build](https://docs.expo.dev/build/introduction/)

## Como rodar localmente

**Pré-requisitos:** Node.js e Expo Go instalado no celular.

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/ConversorTemperatura

# Acesse a pasta
cd ConversorTemperatura

# Instale as dependências
npm install

# Inicie o projeto
npx expo start
```

Escaneie o QR code com o Expo Go para visualizar no celular.

## Gerar o APK

```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```

## Disciplina

- **Curso:** Ciência da Computação
- **Disciplina:** Programação para Dispositivos Móveis
- **Professor:** Prof. Rodrigo Fernandes dos Santos
- **Instituição:** UNIPAC Barbacena
