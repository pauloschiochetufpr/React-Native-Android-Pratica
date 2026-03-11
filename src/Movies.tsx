import {View, Image, Text, StyleSheet} from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';
import {useState} from "react";

interface MoviesProps {
    ano: number,
    nome: string
}

const Movies = ({ano, nome} :MoviesProps) => {
    const [favorite, setFavorite] = useState(false);

    const heart = favorite ? "heart-outline" : "heart"

    return (
        <View style={Styles.movie}>
            <Image 
                style={Styles.image}        
                source={require('../assets/sumo_card.png')}
            />
            <Text style={Styles.name}>
                {nome} - {ano}
            </Text>
            <Ionicons 
            name={heart}
            size={24} 
            color="black" 
            onPress={() => {
                setFavorite(!favorite);
            }}
            />
        </View>

    )        
}

const Styles = StyleSheet.create({
    movie: {
        padding: 10,
        fontSize: 20,
        flexDirection: "row",
        alignItems: "center",
        borderBottomColor: "#ccc",
        borderBottomWidth: 1,
    },
    name: {
        paddingLeft: 10,
        flex: 1, 
        color: "#000",
    },
    image: {
        height: 50,
        width: 50,
    }
});

export default Movies;