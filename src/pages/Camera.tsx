import { Ionicons } from '@expo/vector-icons';
import { CameraView, CameraType, useCameraPermissions, FlashMode  } from 'expo-camera';
import {  useState, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Button } from 'react-native';
import { NavigationProp, useNavigation, useRoute } from '@react-navigation/native'

export default function App() {

    const [permission, requestCameraPermission] = useCameraPermissions();


    const navigation = useNavigation<NavigationProp<any>>()
    const route = useRoute()
    
    const [facing, setFacing] = useState<CameraType>('back');
    const cameraRef = useRef<CameraView>(null);

    const { onPhotoTaken } = route.params as {
        onPhotoTaken?: (uri: string) => void
    }
    
    function toggleCameraFacing() {
        setFacing(current => current === 'back' ? 'front' : 'back');
    }

    const takePicture = async () => {
        if (!cameraRef.current) return
        const photo = await cameraRef.current.takePictureAsync()
        onPhotoTaken?.(photo.uri)

        navigation.goBack()
    }
    async function requestPermission() {
        if (!permission?.granted) {
            await requestCameraPermission()
        }
    }
    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 }}>
                <Text style={{ textAlign: 'center', marginBottom: 8 }}>Precisamos da permissão da câmera, clique em "Permitir" ou vá em suas configurações</Text>
                <Button title="Permitir" onPress={requestPermission} />
            </View>
        );
    }

  return (
    <View style={styles.container}>
        <View style={styles.camera}>
            <CameraView ref={cameraRef} style={styles.camera} facing={facing}>
                <View style={styles.topControls}>
                    <TouchableOpacity  style={styles.roundButton} onPress={toggleCameraFacing}>
                        <Ionicons name="camera-reverse" size={28} color="white" />
                    </TouchableOpacity>
                </View>
            </CameraView>
        </View>
        <TouchableOpacity style={[styles.buttonContainer, styles.button]} onPress={takePicture}>
            <Ionicons name="camera" size={22} color="#fff" />
            <Text style={{color: '#fff', marginLeft: 10}}>Tirar foto</Text>
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({

    // GERAL
    container: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
    },

    // styles - camera
    camera: {
        flex: 1,
        borderRadius: "0 100px 0 0",
    },

    topControls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 20,
    },
    roundButton: {
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: 10,
        borderRadius: 50,
    },
    button: {
        backgroundColor: 'black',
        padding: 10,
        borderRadius: 10,
    },
    buttonContainer: {
        display: 'flex',
        margin: 32,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row', 
    }
});
