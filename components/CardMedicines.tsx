
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

type CardMedicinesProps = {
    status: boolean
};

export default function CardMedicines({ nome, status }: CardMedicinesProps) {
    return (
        <View style={styles.card_container}>

            <Image
                source={require('../assets/images/Dipirona.png')}
                style={styles.image}
            />

            <View className='card-info'>
                <Text style={styles.text}>Dipirona - 500mg</Text>
                <Text style={styles.text}>2x <MaterialCommunityIcons name="pill" size={24} color={"#fff"} /> | 12:00 - 18:00</Text>
                <View style={[
                    styles.card_status,
                    { backgroundColor: status ? 'green' : 'red' }
                ]}>
                    <Text style={styles.text}>Status</Text>
                </View>
            </View>


        </View>
    );
}


const styles = StyleSheet.create({
    card_container: {
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        // backgroundColor: "#4e4e4eff",
        width: "80%",
        height: 120,
        backgroundColor: "#4281e0ff",
        marginTop: 12,
        borderRadius: 20,
        gap: 30
    },
    image: {
        width: 100,
        height: 100,
    }, text: {
        color: '#fff',
        fontSize: "1rem",
    }, card_status: {
        padding: 10,
        marginTop: 5,
        borderRadius: 8,
        backgroundColor: "#9b1b1bff",
        display: "flex",
        alignItems: "center"
    }

});



