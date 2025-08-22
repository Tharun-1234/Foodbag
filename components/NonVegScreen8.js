
import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from "react-native";

const ChickenBiryaniCard = ({ navigation }) => {
    const [quantity, setQuantity] = useState(1);
    const pricePerItem = 280;
    const totalPrice = quantity * pricePerItem;
    const handleOrder = () => {
        navigation.navigate("OrderScreen", { price: totalPrice, foodName: "Chicken Lollipop" });
    };
    return (
        <ScrollView>
            <View style={styles.container}>
                <Image
                    source={{
                        uri: 'https://www.whiskaffair.com/wp-content/uploads/2020/09/Chicken-Chettinad-Curry-2-3.jpg'
                    }}
                    style={styles.image}
                />
                <Text style={styles.title}>Chicken Lollipop</Text>
                <Text style={styles.rating}>4.7 <Text style={styles.grayText}>Rating</Text></Text>
                <Text style={styles.description}>
                    Chicken Lollipop is a popular Indo-Chinese appetizer that crispy and spicy. It is made by frenching
                    chicken wings are deep-frying or baking them to perfection. The dish is often tossed in a tangy and spicy sauce
                    . Here a detailed breakdown of what makes Chicken Lollipop so tasty:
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
        height: "auto",  // or remove height entirely
        minHeight: 670,
    },
    image: {
        width: "100%",
        height: 190,
        borderRadius: 10,
        marginBlockEnd: 20,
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
    description: {
        fontSize: 18,
        textAlign: "center",
        marginVertical: 10,
        fontFamily: 'inter',
        color: 'rgba(0, 0, 0, 0.56)',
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
        color: 'green',
        marginEnd: 230,
        marginVertical: 40,
    },
    buttonContainer: {
        marginTop: 20,
        width: "100%",
        alignItems: "center",
    },
    orderButton: {
        backgroundColor: "red",
        paddingVertical: 7,
        paddingHorizontal: 25,
        borderRadius: 10,
        marginVertical: 10,
    },
    orderText: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "bold",
    },
});
export default ChickenBiryaniCard;