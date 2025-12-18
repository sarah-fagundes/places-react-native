import React from 'react'
import { NavigationProp, useNavigation, useRoute } from '@react-navigation/native'
import { Button, StyleSheet, Text, TextInput, View, TouchableOpacity, Image } from 'react-native'
import { useCameraPermissions } from 'expo-camera';


import * as placeRepo from '../services/place.repo'
import { Place } from '../models'

export default function PlacePage() {
    
    const navigation = useNavigation<NavigationProp<any>>()
    const route = useRoute()
    const param = route.params as Place

    const [name, setName] = React.useState(param.name || '')
    const [description, setDescription] = React.useState(param.description || '')
    const [photoUri, setPhotoUri] = React.useState(param.photoUri || null)


    React.useEffect(() => {
        navigation.setOptions({ title: param.name ? 'Editar Local' : 'Novo Local' })
    }, [])
    async function savePlace() {
        if (name.length === 0) {
            alert('Informe o nome do local')
        } else {
            const place = {
                name, description,
                latitude: param.latitude,
                longitude: param.longitude,
                photoUri: photoUri
            } as Place

            console.log(place, "PLACE");
            placeRepo.save(place).then(() => {
                navigation.goBack()
            })
        }
        
    }

    function removePlace() {
        placeRepo.remove(param).then(() => {
            navigation.goBack()
        })
    }
    
    function goToCamera() {
        navigation.navigate('Camera', {
            onPhotoTaken: (uri: string) => {
                setPhotoUri(uri)
            },
        })
    }
    
    return (
        <View style={styles.container}>
            <View style={ styles.camera }>
                <View style={styles.fullView}>  
                    { photoUri ? (
                        <>
                            <Image source={{ uri: photoUri }} style={styles.photo} />
                            <TouchableOpacity style={styles.overlay} onPress={goToCamera}>
                                <Text style={styles.overlayText}>Trocar foto</Text>
                            </TouchableOpacity>
                        </>
                    ) : (
                        <View style={styles.center} >
                            <Button title="Adicionar foto"  color="#999" onPress={goToCamera}></Button>
                        </View>
                    ) }            
                </View>
            </View>
            <View style={{ flex: 2 }}>
                <Text>Nome:</Text>
                <TextInput style={styles.input} value={name} onChangeText={setName} />

                <Text>Descrição:</Text>
                <TextInput style={styles.input} value={description} onChangeText={setDescription} />
            </View>
            <View style={styles.buttonArea}>
                <View style={styles.buttonView}>
                 <Button color="red" title="Remover" onPress={removePlace} />
                </View>
                <View style={styles.buttonView}>
                    <Button title="Salvar" onPress={savePlace} />
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    container: {
        flex: 3,
        padding: 40,
    },
    camera: {
        flex: 3,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderRadius: 5,
        borderColor: '#999',
        marginBottom: 32,    
        borderStyle: 'dotted'
    },
    input: {
        padding: 10,
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 20,
        borderColor: '#999',
    },
    buttonArea: {


        flex: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonView: {
        marginTop: 12,
    },

    photo: {
        width: '100%',
        height: '100%',
        borderRadius: 5,
        resizeMode: 'cover'
    },
    fullView: {
        width: '100%',
        height: '100%',
    },
    overlay: {
        position: 'absolute',
        bottom: 10,
        right: 10,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    overlayText: {
        color: '#fff',
        fontSize: 12,
    }
})