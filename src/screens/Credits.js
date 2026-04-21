import {View,TouchableOpacity,Text,StyleSheet,ScrollView,Image} from "react-native";

export default function Credits({navigation}){
    return(
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Creditos</Text>
            
            <View style={styles.componentes}>
                <Text style={styles.text}>Grupo</Text>
                <Text style={styles.details}>5B Ti Bis</Text>
            </View>
            <View style={styles.componentes}>
                <Text style={styles.text}>Materia</Text>
                <Text style={styles.details}>"DESARROLLO DE APLICACIONES MÓVILES"</Text>
            </View>
            <View style={styles.componentes}>
                <Text style={styles.text}>Nombre del docente</Text>
                <Text style={styles.details}>ANA LAURA LARA CHAIREZ</Text>
            </View>
            <View style={styles.componentes}>
                <Text style={styles.text}>Cuatrimestre</Text>
                <Text style={styles.details}>
                5</Text>
            </View>
            <View style={styles.componentes}>
                <Text style={styles.text}>Fecha de entrega</Text>
                <Text style={styles.details}>
                24 de Abril de 2026</Text>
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
        fontSize: 32,
        fontWeight: "900",
        color: "#FFFFFF",
        textAlign: "center",
        marginBottom: 30,
        textTransform: "uppercase",
        letterSpacing: 3,
    },
    componentes: {
        backgroundColor: "#111111",
        marginBottom: 12,
        padding: 15,
        borderRadius: 4,
        borderLeftWidth: 4,
        borderLeftColor: "#00E5FF", // Detalle cian
        // Efecto visual de tarjeta técnica
        borderBottomWidth: 1,
        borderBottomColor: "#222",
    },
    text: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#00E5FF", // Etiqueta en cian (Grupo, Materia, etc.)
        textTransform: "uppercase",
        marginBottom: 2,
        letterSpacing: 1,
    },
    details: {
        fontSize: 18,
        color: "#FFFFFF", // Valor en blanco para resaltar
        fontWeight: "600",
    },
    button: {
        backgroundColor: "#111111",
        marginTop: 20,
        marginBottom: 40,
        padding: 18,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: "#00E5FF",
        alignItems: "center",
    },
    buttonText: { // Recuerda cambiar el <Text style={styles.button}> por este
        color: "#00E5FF",
        fontSize: 16,
        fontWeight: "800",
        textTransform: "uppercase",
        letterSpacing: 1,
    }
});