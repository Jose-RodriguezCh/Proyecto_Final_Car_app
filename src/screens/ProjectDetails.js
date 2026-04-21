import {View,TouchableOpacity,Text,StyleSheet,ScrollView} from "react-native";

export default function ProjectDetails({navigation}){
    return(
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Descripcion del projecto</Text>
            
            <View style={styles.box}>
                <Text style={styles.text}>¿Qué es el carrito seguidor de línea?</Text>
                <Text style={styles.details}>Es un vehículo robótico autónomo diseñado 
                    para desplazarse siguiendo una línea trazada en el suelo, generalmente 
                    de color negro sobre una superficie clara, utilizando sensores que 
                    detectan el camino.</Text>
            </View>
            <View style={styles.box}>
                <Text style={styles.text}>¿Qué problema resuelve o para qué fue desarrollado?</Text>
                <Text style={styles.details}>Este tipo de carrito fue desarrollado para 
                    automatizar el desplazamiento en rutas predefinidas sin intervención 
                    humana. Se utiliza como base en sistemas de transporte automatizado 
                    en fábricas, almacenes y en aplicaciones educativas para aprender sobre 
                    robótica y control.</Text>
            </View>
            <View style={styles.box}>
                <Text style={styles.text}>Objetivo general del proyecto</Text>
                <Text style={styles.details}>Diseñar y construir un carrito seguidor de línea 
                    utilizando una ESP32, sensores y motores, capaz de seguir una trayectoria 
                    marcada de manera autónoma y eficiente.</Text>
            </View>
            <View style={styles.box}>
                <Text style={styles.text}>Descripción general de su funcionamiento</Text>
                <Text style={styles.details}>El carrito utiliza tres sensores para detectar 
                    la línea en el suelo. Estos sensores envían señales a la ESP32, que actúa 
                    como el cerebro del sistema. Dependiendo de la posición de la línea, la ESP32 
                    controla los motores a través de un puente H, ajustando la velocidad de cada 
                    rueda para mantener el carrito sobre la trayectoria. Funciona con dos motores 
                    (uno por rueda) y baterías de 3.5 V que suministran la energía necesaria.</Text>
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
        paddingHorizontal: 20,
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
    box: {
        backgroundColor: "#111111", // Fondo oscuro para las secciones
        marginBottom: 20,
        padding: 20,
        borderRadius: 4,
        borderLeftWidth: 4,
        borderLeftColor: "#00E5FF", // Detalle cian
        // Sombra sutil para separar del fondo
        elevation: 3,
        shadowColor: "#00E5FF",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    text: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#00E5FF", // El título de la sección en cian
        marginBottom: 10,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    details: {
        fontSize: 15,
        color: "#CCCCCC", // Gris claro para el cuerpo de texto (mejor lectura que blanco puro)
        lineHeight: 22,
    },
    button: {
        backgroundColor: "#111111",
        marginTop: 10,
        marginBottom: 40, // Espacio extra al final del scroll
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