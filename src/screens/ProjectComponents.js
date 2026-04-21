import {View,TouchableOpacity,Text,StyleSheet,ScrollView,Image} from "react-native";

export default function ProjectComponents({navigation}){
    return(
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Componentes del projecto</Text>
            
            <View style={styles.componentes}>
                <Image
                    source={require("../../assets/ruedas.png")}
                    style={styles.image}/>
                <View style={styles.det}>
                    <Text style={styles.text}>Ruedas</Text>
                    <Text style={styles.details}>Permiten el desplazamiento del carrito y 
                        transmiten el movimiento generado por los motores al suelo.</Text>
                </View>
            </View>
            <View style={styles.componentes}>
                <Image
                    source={require("../../assets/motores.png")}
                    style={styles.image}/>
                <View style={styles.det}>
                    <Text style={styles.text}>Motores (2)</Text>
                    <Text style={styles.details}>Transforman la energía eléctrica en 
                        movimiento, haciendo girar las ruedas (uno por cada lado).</Text>
                </View>
            </View>
            <View style={styles.componentes}>
                <Image
                    source={require("../../assets/chasis.png")}
                    style={styles.image}/>
                <View style={styles.det}>
                    <Text style={styles.text}>Chasis</Text>
                    <Text style={styles.details}>Estructura física del carrito donde se montan 
                        todos los componentes.</Text>
                </View>
            </View>
            <View style={styles.componentes}>
                <Image
                    source={require("../../assets/portapilas.png")}
                    style={styles.image}/>
                <View style={styles.det}>
                    <Text style={styles.text}>Portapilas</Text>
                    <Text style={styles.details}>Sostiene y conecta las baterías al circuito.</Text>
                </View>
            </View>
            <View style={styles.componentes}>
                <Image
                    source={require("../../assets/baterias.png")}
                    style={styles.image}/>
                <View style={styles.det}>
                    <Text style={styles.text}>Baterías (3.5 V)</Text>
                    <Text style={styles.details}>Fuente de energía que alimenta todo el sistema.</Text>
                </View>
            </View>
            <View style={styles.componentes}>
                <Image
                    source={require("../../assets/cables.jpg")}
                    style={styles.image}/>
                <View style={styles.det}>
                    <Text style={styles.text}>Cables (jumpers y cables de cobre)</Text>
                    <Text style={styles.details}>Permiten realizar las conexiones eléctricas entre los componentes.</Text>
                </View>
            </View>
            <View style={styles.componentes}>
                <Image
                    source={require("../../assets/protoboard.jpg")}
                    style={styles.image}/>
                <View style={styles.det}>
                    <Text style={styles.text}>Protoboard (placa de pruebas)</Text>
                    <Text style={styles.details}>Facilita el armado del circuito sin necesidad de soldar.</Text>
                </View>
            </View>
            <View style={styles.componentes}>
                <Image
                    source={require("../../assets/esp32.jpg")}
                    style={styles.image}/>
                <View style={styles.det}>
                    <Text style={styles.text}>ESP32</Text>
                    <Text style={styles.details}>Es el “cerebro” del carrito. Procesa la información de los 
                        sensores y controla los motores.</Text>
                </View>
            </View>
            <View style={styles.componentes}>
                <Image
                    source={require("../../assets/sensores.jpg")}
                    style={styles.image}/>
                <View style={styles.det}>
                    <Text style={styles.text}>Sensores (3)</Text>
                    <Text style={styles.details}>Detectan la línea en el suelo (generalmente mediante 
                        infrarrojo) y envían esa información al ESP32.</Text>
                </View>
            </View>
            <View style={styles.componentes}>
                <Image
                    source={require("../../assets/puenteh.jpeg")}
                    style={styles.image}/>
                <View style={styles.det}>
                    <Text style={styles.text}>Puente H (Driver de motores)</Text>
                    <Text style={styles.details}>Permite controlar la dirección y velocidad de los 
                        motores desde la ESP32 (adelante, atrás, giro).</Text>
                </View>
            </View>
            <TouchableOpacity
            style={styles.button}
            onPress={()=> navigation.navigate("MenuScreen")}>
                <Text style={styles.buttonText}>Regresar</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000000", // Fondo negro total
        paddingHorizontal: 15,
        paddingTop: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "900",
        color: "#FFFFFF",
        textAlign: "center",
        marginBottom: 25,
        textTransform: "uppercase",
        letterSpacing: 2,
    },
    componentes: {
        flexDirection: "row",
        backgroundColor: "#111111", // Fondo oscuro
        marginBottom: 15,
        padding: 12,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: "#333", // Borde sutil inicial
        borderLeftWidth: 4,
        borderLeftColor: "#00E5FF", // Acento cian
        alignItems: "center",
    },
    det: {
        flex: 1, // Usa el espacio restante de la fila
        paddingLeft: 10,
    },
    text: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#00E5FF", // Título del componente en cian
        marginBottom: 4,
        textTransform: "uppercase",
    },
    details: {
        fontSize: 14,
        color: "#CCCCCC", // Gris claro para descripción
        lineHeight: 18,
    },
    image: {
        width: 80, // Tamaño fijo para que todos se vean alineados
        height: 80,
        borderRadius: 4,
        backgroundColor: "#222", // Fondo para imágenes con transparencia
        borderWidth: 1,
        borderColor: "#444",
    },
    button: {
        backgroundColor: "#111111",
        marginTop: 10,
        marginBottom: 40,
        padding: 18,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: "#00E5FF",
        alignItems: "center",
    },
    buttonText: {
        color: "#00E5FF",
        fontSize: 16,
        fontWeight: "800",
        textTransform: "uppercase",
        letterSpacing: 1,
    }
});