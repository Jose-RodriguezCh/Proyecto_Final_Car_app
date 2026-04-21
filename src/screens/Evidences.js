import {View,TouchableOpacity,Text,StyleSheet,ScrollView,Image} from "react-native";

export default function Evidences({navigation}){
    return(
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Evidencias del projecto</Text>
            
            <View style={styles.componentes}>
                <Image
                    source={require("../../assets/banner.jpeg")}
                    style={styles.image}/>
            </View>
            <View style={styles.componentes}>
                <Image
                    source={require("../../assets/prueba2.jpeg")}
                    style={styles.image}/>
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
        backgroundColor: "#111111", // Fondo oscuro
        marginBottom: 25,
        padding: 10,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: "#333",
        // Efecto de brillo sutil para las fotos
        shadowColor: "#00E5FF",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.7,
        shadowRadius: 10,
        elevation: 5,
    },
    image: {
        width: "100%",
        height: 250, // Ajustado para que no ocupe toda la pantalla y permita ver el resto
        borderRadius: 2,
        resizeMode: "cover", // Asegura que la imagen llene el espacio sin deformarse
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
    buttonText: { // No olvides usar styles.buttonText en el componente <Text>
        color: "#00E5FF",
        fontSize: 16,
        fontWeight: "800",
        textTransform: "uppercase",
        letterSpacing: 1,
    }
});