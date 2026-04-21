import {Text,Image,ScrollView,TouchableOpacity,StyleSheet} from "react-native";

export default function HomeScreen({navigation}){
    return(
        <ScrollView style={styles.container}>
            <Text style={styles.sectionName}>
                Proyecto: Line following car
            </Text>
            <Text style={styles.sectionName}>
                Equipo: "left3dead "
            </Text>
            <Image
            source={require("../../assets/banner.jpeg")}
            style={styles.banner}/>
            <TouchableOpacity
            style={styles.button}
            onPress={()=> navigation.navigate("MenuScreen")}>
                <Text style={styles.buttonText}>Menu</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000000", // Negro total
        paddingTop: 50, // Más espacio arriba para el título
    },
    sectionName: {
        fontSize: 24,
        fontWeight: "900",
        color: "#FFFFFF",
        textAlign: "center",
        textTransform: "uppercase",
        letterSpacing: 2,
        paddingHorizontal: 20,
        marginBottom: 10, // Menos espacio entre líneas de título
    },
    banner: {
        width: "90%",
        height: 250, // Un poco más alto para que luzca la foto del carrito
        alignSelf: "center",
        borderRadius: 4, // Consistencia con los bordes rectos
        marginTop: 30,
        marginBottom: 40,
        borderWidth: 2,
        borderColor: "#00E5FF", // Marco cian para el banner
        // Efecto de brillo para la imagen principal
        shadowColor: "#00E5FF",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 15,
    },
    button: {
        backgroundColor: "#111111",
        marginHorizontal: 40, // Botón más centrado y no tan ancho
        padding: 20,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: "#00E5FF",
        alignItems: "center",
        elevation: 10,
    },
    buttonText: { // Recuerda cambiar styles.button por styles.buttonText en el <Text>
        color: "#00E5FF",
        fontSize: 18,
        fontWeight: "900",
        textTransform: "uppercase",
        letterSpacing: 2,
    }
});