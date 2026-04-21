import {View,TouchableOpacity,Text,StyleSheet,ScrollView,Image} from "react-native";

export default function Functionality({navigation}){
    return(
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Funcionalidad del projecto</Text>
            
            <View style={styles.componentes}>
                <Text style={styles.text}>¿Cómo detecta la línea?</Text>
                <Text style={styles.details}>El carrito utiliza tres sensores (generalmente infrarrojos) 
                    ubicados en la parte frontal. Estos sensores emiten luz y miden la reflexión 
                    sobre la superficie:{"\n"}{"\n"}
                    Superficie clara → refleja más luz{"\n"}
                    Línea negra → refleja menos luz{"\n"}{"\n"}
                    De esta forma, el carrito puede identificar dónde está la línea.</Text>
            </View>
            <View style={styles.componentes}>
                <Text style={styles.text}>¿Cómo responde al cambio de trayectoria?</Text>
                <Text style={styles.details}>Dependiendo de qué sensor detecte la línea, el sistema ajusta el movimiento:
                {"\n"}{"\n"}
                Sensor central activo → el carrito avanza recto{"\n"}
                Sensor izquierdo activo → el carrito gira a la izquierda{"\n"}
                Sensor derecho activo → el carrito gira a la derecha{"\n"}
                {"\n"}
                La ESP32 procesa esta información y controla los motores mediante el puente H.</Text>
            </View>
            <View style={styles.componentes}>
                <Text style={styles.text}>Flujo básico de funcionamiento</Text>
                <Text style={styles.details}>
                Los sensores leen la superficie constantemente{"\n"}{"\n"}
                Envían señales a la ESP32{"\n"}{"\n"}
                La ESP32 interpreta la posición de la línea{"\n"}{"\n"}
                Se envían instrucciones al puente H{"\n"}{"\n"}
                El puente H ajusta la velocidad y dirección de los motores{"\n"}{"\n"}
                El carrito corrige su trayectoria y sigue la línea.</Text>
            </View>
            <View style={styles.componentes}>
                <Text style={styles.text}>Etapas del proceso (lógica general)</Text>
                <Text style={styles.details}>
                Lectura: Los sensores detectan la línea{"\n"}{"\n"}
                Procesamiento: La ESP32 analiza los datos{"\n"}{"\n"}
                Decisión: Se determina hacia dónde girar o si avanzar{"\n"}{"\n"}
                Acción: Los motores ejecutan el movimiento</Text>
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
    componentes: {
        backgroundColor: "#111111", // Fondo oscuro para las secciones
        marginBottom: 20,
        padding: 20,
        borderRadius: 4,
        borderLeftWidth: 4,
        borderLeftColor: "#00E5FF", // Detalle cian consistente
        // Sombra sutil
        elevation: 3,
        shadowColor: "#00E5FF",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    text: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#00E5FF", // Títulos internos en cian
        marginBottom: 10,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    details: {
        fontSize: 15,
        color: "#CCCCCC", // Gris claro para el cuerpo de texto
        lineHeight: 22,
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
        justifyContent: "center",
    },
    // Nota: Recuerda usar este estilo en el <Text> dentro del botón
    buttonText: {
        color: "#00E5FF",
        fontSize: 16,
        fontWeight: "800",
        textTransform: "uppercase",
        letterSpacing: 1,
        textAlign: "center",
    }
});