import React from 'react'
import { StyleSheet, Text, View, Image } from 'react-native'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { Ionicons } from '@expo/vector-icons';

import * as placeRepo from '../services/place.repo'
import { Place } from '../models'

export default function ListPage() {

    const navigation = useNavigation<NavigationProp<any>>()

    const [places, setPlaces] = React.useState<Place[]>([])

    React.useEffect(() => {
        navigation.addListener('focus', () => {
            placeRepo.getList().then(places => setPlaces(places))
        })
    }, [])

    function goToEditPlace(place: Place) {
        navigation.navigate('Place', place)
    }

    return (
        <View style={styles.container}>
            { places.map(place => (
                <View
                    style={styles.line}
                    key={place.latitude +'-'+ place.longitude}
                    onTouchEnd={() => goToEditPlace(place)}
                >
                    { place.photoUri ? (
                        <Image source={{ uri: place.photoUri }} style={styles.image}/>
                    ) : (
                        <Ionicons name="camera" size={50} color="#a3a3a3ff" />
                    )}
                    <View style={{ flex: 1, marginLeft: 10, gap: 4 }}>
                        <Text>Nome: {place.name}</Text>
                        <Text>Descrição: {place.description}</Text>
                    </View>
                </View>
            )) }
        </View>
    )
}

const styles = StyleSheet.create({
    image: {
        width: 50,
        height: 50,
        borderRadius: 4
    },
    container: {
        flex: 1,
    },
    line: {
        display: 'flex',
        flexDirection: 'row',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
});
