
import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from "react-native";


const ChickenBiryaniCard = ({ navigation }) => {
    const [quantity, setQuantity] = useState(1);
    const pricePerItem = 150;
    const totalPrice = quantity * pricePerItem;
    const handleOrder = () => {
        navigation.navigate("OrderScreen", { price: totalPrice, foodName: "Dal Curry" });
    };

    return (
        <ScrollView>
            <View style={styles.container}>
                <Image
                    source={{
                        uri: "https://tikkastotapas.com/wp-content/uploads/2021/08/IMG_9208-2.jpg"
                    }}
                    style={styles.image}
                />
                <Text style={styles.title}>Dal Curry</Text>
                <Text style={styles.rating}>4.3 <Text style={styles.grayText}>Rating</Text></Text>
                <Text style={styles.description}>
                    Dal Curry is a flavorful and nutritious dish made from lentils
                    cooked with spices, onions, tomatoes, and aromatic herbs.
                </Text>
                <View style={styles.quantityContainer}>
                    <TouchableOpacity onPress={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}>
                        <Text style={styles.quantityButton}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>{quantity}</Text>
                    <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
                        <Text style={styles.quantityButton}>+</Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.price}>{totalPrice} Rs</Text>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.orderButton} onPress={handleOrder}>
                        <Text style={styles.orderText}>Order</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 16,
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
        minHeight: 670,
    },
    image: {
        width: "100%",
        height: 190,
        borderRadius: 10,
        marginVertical: 30,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginTop: 10,
    },
    rating: {
        fontSize: 16,
        color: "red",
        marginTop: 4,
    },
    grayText: {
        color: "gray",
    },
    quantityContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 10,
    },
    quantityButton: {
        fontSize: 30,
        fontWeight: "bold",
        paddingHorizontal: 25,
        color: "red",
    },
    quantityText: {
        fontSize: 22,
        fontWeight: "bold",
        marginHorizontal: 10,
    },
    price: {
        fontSize: 25,
        fontWeight: "bold",
        color: "green",
        alignSelf: "flex-start",
        marginVertical: 20,
    },
    buttonContainer: {
        marginTop: 20,
        width: "100%",
        alignItems: "center",
    },
    orderButton: {
        backgroundColor: "red",
        paddingVertical: 10,
        paddingHorizontal: 25,
        borderRadius: 10,
    },
    orderText: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "bold",
    },
});

export default ChickenBiryaniCard;
