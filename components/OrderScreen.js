import React, { useState, useCallback } from 'react';
import {
    Text,
    SafeAreaView,
    StyleSheet,
    View,
    TextInput,
    Image,
    ScrollView,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
    Linking
} from 'react-native';
import * as MailComposer from 'expo-mail-composer';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

const saveOrderToHistory = async (orderData) => {
    try {
        const existing = await AsyncStorage.getItem('orders');
        const orders = existing ? JSON.parse(existing) : [];
        orders.push(orderData);
        await AsyncStorage.setItem('orders', JSON.stringify(orders));
    } catch (err) {
        console.log('Failed to save order:', err);
    }
};

const OrderScreen = ({ route, navigation }) => {
    const { price, foodName } = route.params;
    const [userName, setUserName] = useState('');
    const [userAddress, setUserAddress] = useState('');
    const [imageUri, setImageUri] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isFetchingLocation, setIsFetchingLocation] = useState(false);
    const [location, setLocation] = useState(null);

    const generateOrderNumber = useCallback(() => {
        const timestamp = Date.now();
        const randomNum = Math.floor(Math.random() * 10000);
        return `ORD${timestamp}${randomNum}`;
    }, []);

    const clearForm = useCallback(() => {
        setUserName('');
        setUserAddress('');
        setImageUri(null);
        setLocation(null);
    }, []);

    const sendEmailAndSaveOrder = useCallback(async () => {
        if (!userName || !userAddress) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setIsSubmitting(true);
        const orderNumber = generateOrderNumber();

        try {
            const orderData = {
                orderId: orderNumber,
                foodName,
                customerName: userName,
                deliveryAddress: userAddress,
                totalAmount: price,
                imageUri,
                location: location ? {
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude
                } : null
            };

            // Prepare email content
            let emailBody = `Thank you for your order!\nYour order details:
- Order ID: ${orderNumber}
- Food Name: ${foodName}
- Customer Name: ${userName}
- Delivery Address: ${userAddress}`;

            // Add location link if available
            if (location) {
                const mapLink = `https://www.google.com/maps?q=${location.coords.latitude},${location.coords.longitude}`;
                emailBody += `\n- Delivery Location: ${mapLink}`;
            }

            emailBody += `\n- Total Amount: $${price}`;

            // Send email
            try {
                const isAvailable = await MailComposer.isAvailableAsync();
                if (isAvailable) {
                    await MailComposer.composeAsync({
                        recipients: ['tharunco73@gmail.com'],
                        subject: `New Order #${orderNumber}`,
                        body: emailBody,
                        attachments: imageUri ? [imageUri] : [],
                    });
                } else {
                    // Fallback if email is not available
                    Alert.alert(
                        'Email Not Available',
                        'Would you like to copy the order details to clipboard?',
                        [
                            {
                                text: 'Copy Details',
                                onPress: () => {
                                    // Implement clipboard copy functionality
                                    // You might want to use expo-clipboard for this
                                }
                            },
                            {
                                text: 'Cancel',
                                style: 'cancel'
                            }
                        ]
                    );
                }
            } catch (emailError) {
                console.log('Email sending failed:', emailError);
            }

            // Save to local storage
            await saveOrderToHistory(orderData);

            // Success case - show alert and navigate to home
            Alert.alert(
                'Order Successful',
                `Your order has been placed successfully! Order ID: ${orderNumber}`,
                [
                    {
                        text: 'OK',
                        onPress: () => {
                            clearForm();
                            navigation.navigate('Home', {
                                showOrderSuccess: true,
                                orderId: orderNumber,
                            });
                        }
                    }
                ]
            );

        } catch (error) {
            Alert.alert(
                'Error',
                'Failed to process order',
                [{ text: 'OK', style: 'cancel' }]
            );
        } finally {
            setIsSubmitting(false);
        }
    }, [userName, userAddress, imageUri, price, foodName, location, navigation, generateOrderNumber, clearForm]);

    const pickImage = useCallback(async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Error', 'Camera roll permissions required');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaType.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.8,
        });

        if (!result.canceled) {
            setImageUri(result.assets[0].uri);
        }
    }, []);

    const getCurrentLocation = useCallback(async () => {
        setIsFetchingLocation(true);

        try {
            // Request permission
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permission Denied', 'Location permission is required to use this feature');
                return;
            }

            // Get current position
            let currentLocation = await Location.getCurrentPositionAsync({});
            setLocation(currentLocation);

            // Reverse geocode to get address
            let addressResponse = await Location.reverseGeocodeAsync({
                latitude: currentLocation.coords.latitude,
                longitude: currentLocation.coords.longitude,
            });

            if (addressResponse.length > 0) {
                const address = addressResponse[0];
                // Format the address
                const formattedAddress = [
                    address.name,
                    address.street,
                    address.city,
                    address.region,
                    address.postalCode,
                    address.country
                ].filter(Boolean).join(', ');

                setUserAddress(formattedAddress);
            }
        } catch (error) {
            console.error('Error getting location:', error);
            Alert.alert('Error', 'Failed to get your location. Please try again or enter manually.');
        } finally {
            setIsFetchingLocation(false);
        }
    }, []);

    const openMap = useCallback(() => {
        if (location) {
            const url = `https://www.google.com/maps?q=${location.coords.latitude},${location.coords.longitude}`;
            Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
        }
    }, [location]);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <Text style={styles.title}>Order Details</Text>

                <View style={styles.orderSummary}>
                    <Text style={styles.summaryText}>Order Summary:</Text>
                    <Text style={styles.summaryText}>- Food Name: {foodName}</Text>
                    <Text style={styles.summaryText}>- Customer Name: {userName}</Text>
                    <Text style={styles.summaryText}>- Delivery Address: {userAddress}</Text>
                    {location && (
                        <Text style={styles.summaryText}>- Location: Available (will be included in email)</Text>
                    )}
                    <Text style={styles.summaryText}>- Total Amount: ${price}</Text>
                </View>

                <TextInput
                    style={styles.input}
                    placeholder="Enter your name"
                    value={userName}
                    onChangeText={setUserName}
                />

                <View style={styles.addressContainer}>
                    <TextInput
                        style={styles.input1}
                        placeholder="Enter delivery address"
                        value={userAddress}
                        onChangeText={setUserAddress}
                        multiline
                        textAlignVertical="top"
                    />
                    <TouchableOpacity
                        style={styles.locationButton}
                        onPress={getCurrentLocation}
                        disabled={isFetchingLocation}
                    >
                        {isFetchingLocation ? (
                            <ActivityIndicator color="#fff" size="small" />
                        ) : (
                            <Text style={styles.buttonText}>Use Current Location</Text>
                        )}
                    </TouchableOpacity>
                    {location && (
                        <TouchableOpacity
                            style={styles.mapButton}
                            onPress={openMap}
                        >
                            <Text style={styles.buttonText}>View on Map</Text>
                        </TouchableOpacity>
                    )}
                </View>

                <TouchableOpacity
                    style={styles.imagePickerButton}
                    onPress={pickImage}
                >
                    <Text style={styles.buttonText}>Select Image (Optional)</Text>
                </TouchableOpacity>

                {imageUri && (
                    <Image
                        source={{ uri: imageUri }}
                        style={styles.image}
                        resizeMode="cover"
                    />
                )}

                <TouchableOpacity
                    style={[styles.sendButton, isSubmitting && styles.disabledButton]}
                    onPress={sendEmailAndSaveOrder}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <ActivityIndicator color="#fff" size="small" />
                    ) : (
                        <Text style={styles.buttonText}>Send Order Details</Text>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    scrollContainer: {
        flexGrow: 1,
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
        textAlign: 'center',
    },
    orderSummary: {
        width: '100%',
        padding: 15,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        marginBottom: 20,
        backgroundColor: '#fff',
    },
    summaryText: {
        fontSize: 16,
        marginBottom: 5,
        color: '#333',
    },
    input: {
        width: '100%',
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 15,
        marginBottom: 15,
        backgroundColor: '#fff',
    },
    input1: {
        width: '100%',
        height: 100,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginBottom: 15,
        backgroundColor: '#fff',
        textAlignVertical: 'top',
    },
    addressContainer: {
        marginBottom: 15,
    },
    locationButton: {
        width: '100%',
        height: 50,
        backgroundColor: '#6c757d',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    mapButton: {
        width: '100%',
        height: 50,
        backgroundColor: '#17a2b8',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    imagePickerButton: {
        width: '100%',
        height: 50,
        backgroundColor: '#007bff',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    sendButton: {
        width: '100%',
        height: 50,
        backgroundColor: '#28a745',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    disabledButton: {
        backgroundColor: '#cccccc',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    image: {
        width: 200,
        height: 200,
        borderRadius: 10,
        alignSelf: 'center',
        marginBottom: 15,
    },
});

export default React.memo(OrderScreen);