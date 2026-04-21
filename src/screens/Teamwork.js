import {View,TouchableOpacity,Text,StyleSheet,ScrollView} from "react-native";

export default function Teamwork({navigation}){
    return(
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Equipo de Trabajo</Text>
            <Text style={styles.text}>Nombre del Equipo: "left3dead "</Text>
            <View style={styles.integrantes}>
                <Text style={styles.details}>-Maximo Diego Gamon Simental</Text>
                <Text style={styles.details}>-Rol: "Codificador"</Text>
            </View>
            <View style={styles.integrantes}>
                <Text style={styles.details}>-Jose Angel Rodriguez Chairez</Text>
                <Text style={styles.details}>-Rol: "Ensamblador"</Text>
            </View>
            <View style={styles.integrantes}>
                <Text style={styles.details}>-Adan Ivan Gutierrez Rodriguez</Text>
                <Text style={styles.details}>-Rol: "Tester"</Text>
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
    integrantes: {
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
        fontSize: 20,
        fontWeight:"bold",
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