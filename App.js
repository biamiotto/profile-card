import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function App() {
return (
    <View style={styles.container}>
        <View style={styles.card}>
            <Image
                source={require(`./assets/33ABCBEC-6EAE-4EE3-AD61-8B9922FFDE1A (1).jpg`)}
                style={styles.avatar}
            />

            <Text style={styles.nome}>Dev Junior</Text>
            <Text style={styles.profissao}>Full Stack Developer</Text>

            <View style={styles.icons}>
                <AntDesign name="github" size={27} color="black" />
                <FontAwesome5 name="linkedin" size={27} color="black" />
                <MaterialCommunityIcons name="email" size={29} color="black" />
            </View>
        </View>

        <Text style={styles.footer}>Beatriz Miotto 😜</Text>

        <StatusBar style="auto" />
    </View>
);
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: '#e9b5f0',
    alignItems: 'center',
    justifyContent: 'center',
    },

card: {
    backgroundColor: '#fff',
    width: 260,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    },

avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
    },

nome: {
    fontSize: 20,
    fontWeight: 'bold',
    },

profissao: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 15,
    },

icons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 120,
    },

footer: {
    marginTop: 20,
    color: 'black',
    fontSize: 14,
}
});
