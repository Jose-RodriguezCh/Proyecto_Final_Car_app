import {View,TouchableOpacity,Text,StyleSheet,ScrollView,Image} from "react-native";

export default function Conclutions({navigation}){
    return(
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Concluciones del projecto</Text>
            
            <View style={styles.componentes}>
                <Text style={styles.details}>Durante el desarrollo del proyecto 
                    se adquirieron conocimientos sobre robótica básica, electrónica 
                    y programación, logrando integrar componentes como sensores, 
                    motores y la ESP32 para crear un sistema autónomo capaz de seguir 
                    una línea. Además, se comprendió cómo interpretar las señales de los 
                    sensores y transformarlas en acciones mediante el control de los motores.
                    {"\n"}{"\n"}
                    A lo largo del proceso se presentaron diversas dificultades, como problemas 
                    en las conexiones eléctricas (falsos contactos en la protoboard y cables), la 
                    calibración de los sensores para detectar correctamente la línea y el control 
                    preciso de los motores para evitar movimientos inestables. También se enfrentaron 
                    retos en la organización del código dentro de la ESP32, lo cual fue clave para 
                    el buen funcionamiento del sistema.
                    {"\n"}{"\n"}
                    Como mejora futura, se propone implementar un sistema que permita trazar y visualizar 
                    la ruta del carrito en tiempo real desde un celular. Esto podría lograrse utilizando 
                    la conectividad de la ESP32 (WiFi o Bluetooth) para enviar datos a una aplicación 
                    móvil, donde se muestre el recorrido seguido. Además, se podrían seguir mejorando 
                    aspectos como la estabilidad del chasis, la precisión en el seguimiento de la línea 
                    y la optimización del código para lograr un funcionamiento más eficiente.</Text>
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
        backgroundColor: "#000000", // Negro total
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
        backgroundColor: "#111111", // Fondo oscuro para el bloque de texto
        marginVertical: 10,
        padding: 20,
        borderRadius: 4,
        borderLeftWidth: 4,
        borderLeftColor: "#00E5FF", // Acento cian
        elevation: 3,
        shadowColor: "#00E5FF",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
    details: {
        fontSize: 16,
        color: "#CCCCCC", // Gris claro para lectura fluida
        lineHeight: 24, // Mayor espacio entre líneas para textos largos
        textAlign: "justify", // Alineación justificada para verse más profesional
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
    buttonText: { // No olvides actualizar el <Text> del botón con este estilo
        color: "#00E5FF",
        fontSize: 16,
        fontWeight: "800",
        textTransform: "uppercase",
        letterSpacing: 1,
    }
});