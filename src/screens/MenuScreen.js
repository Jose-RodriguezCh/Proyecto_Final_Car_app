import {TouchableOpacity,Text,StyleSheet,ScrollView} from "react-native";

export default function MenuScreen({navigation}){
    return(
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Menu Principal</Text>
            <TouchableOpacity
            style={styles.button}
            onPress={()=> navigation.navigate("Teamwork")}>
                <Text style={styles.buttonText}>Equipo de Trabajo</Text>
            </TouchableOpacity>
            <TouchableOpacity
            style={styles.button}
            onPress={()=> navigation.navigate("ProjectDetails")}>
                <Text style={styles.buttonText}>Descripcion del proyecto</Text>
            </TouchableOpacity>
            <TouchableOpacity
            style={styles.button}
            onPress={()=> navigation.navigate("ProjectComponents")}>
                <Text style={styles.buttonText}>Componentes del proyecto</Text>
            </TouchableOpacity>
            <TouchableOpacity
            style={styles.button}
            onPress={()=> navigation.navigate("Functionality")}>
                <Text style={styles.buttonText}>Funcionalidad</Text>
            </TouchableOpacity>
            <TouchableOpacity
            style={styles.button}
            onPress={()=> navigation.navigate("Evidences")}>
                <Text style={styles.buttonText}>Evidencias</Text>
            </TouchableOpacity>
            <TouchableOpacity
            style={styles.button}
            onPress={()=> navigation.navigate("Conclutions")}>
                <Text style={styles.buttonText}>Conclusiones</Text>
            </TouchableOpacity>
            <TouchableOpacity
            style={styles.button}
            onPress={()=> navigation.navigate("Credits")}>
                <Text style={styles.buttonText}>Creditos</Text>
            </TouchableOpacity>
            <TouchableOpacity
            style={styles.button}
            onPress={()=> navigation.navigate("HomeScreen")}>
                <Text style={styles.buttonText}>Volver a Inicio</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000000", // Negro total para máximo contraste
        paddingHorizontal: 25,
    },
    title: {
        fontSize: 32,
        fontWeight: "900",
        color: "#FFFFFF",
        marginTop: 40,
        marginBottom: 30,
        textAlign: "center",
        textTransform: "uppercase", // Estilo más rudo/industrial
        letterSpacing: 2,
    },
    button: {
        backgroundColor: "#111111", // Casi negro para profundidad
        marginBottom: 15,
        padding: 18,
        borderRadius: 4, // Bordes menos redondeados para verse más "maquinal"
        borderLeftWidth: 5, // Línea lateral de acento
        borderLeftColor: "#00E5FF", // Azul neón/cian
        // Sombra sutil
        shadowColor: "#00E5FF",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700",
        letterSpacing: 0.5,
    }
});