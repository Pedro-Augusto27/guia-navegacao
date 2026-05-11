import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'PetDetalhes'>;

export default function Detalhes({ route, navigation }: Props) {
    const { nomePet } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Você vendo os detalhes de : {nomePet}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});
