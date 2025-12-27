import React, { memo, useCallback, useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../../styles/styles";
import { FlatList, Image, PermissionsAndroid, Pressable, RefreshControl, Text, View } from "react-native";
import { imgReq } from "../../constants/imgReq";
import Geolocation from '@react-native-community/geolocation';
import { useDispatch, useSelector } from "react-redux";
import { productsRequest } from "../../redux/product_list/action";

const ProductList = ({ navigation }) => {

    const [location, setLocation] = useState(false);
    const dispatch = useDispatch();
    const { products, loading } = useSelector(state => state.products);



    useEffect(() => {
        getLocation();
        getData()
    }, [])

    const getData = () => {
        dispatch(productsRequest())
    }

    const requestLocationPermission = async () => {
        try {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                {
                    title: 'Geolocation Permission',
                    message: 'Can we access your location?',
                    buttonNeutral: 'Ask Me Later',
                    buttonNegative: 'Cancel',
                    buttonPositive: 'OK',
                },
            );
            if (granted === 'granted') {
                return true;
            } else {
                return false;
            }
        } catch (err) {
            return false;
        }
    };

    const getLocation = () => {
        const result = requestLocationPermission();
        result.then(res => {
            if (res) {
                Geolocation.getCurrentPosition(
                    position => {
                        console.log(position);
                        setLocation(position);
                    },
                    error => {
                        setLocation(false);
                    },
                    { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
                );
            }
        });
    };

    const productlist = useCallback(({ item }) => {
        return < ProductCard product={item} />
    }, [])

    return (
        <SafeAreaView style={[styles.container, {}]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: '#b3d9ff' }}>
                <View>
                    <Image source={imgReq.menuIcon} style={styles.headerIcon} />
                </View>
                <View style={{ flex: 1, marginHorizontal: 10 }}>
                    <Text style={styles.headerTxt}>SHOP HUB</Text>
                </View>
                <View>
                    <Pressable onPress={() => {
                        navigation.navigate('addtocard')
                    }}>
                        <Image source={imgReq.cartIcon} style={styles.headerIcon} />
                    </Pressable>
                </View>
            </View>
            <FlatList
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={getData} />
                }
                data={products ?? []}
                keyExtractor={(_, i) => i.toString()}
                renderItem={productlist}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingVertical: 20, flexGrow: 1 }}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: 'space-evenly' }}
            />
        </SafeAreaView>)
}

const ProductCard = memo(({ product }) => {
    return (
        <View style={styles.productlistCard}>
            <View style={{ alignItems: 'center' }}>
                <Image source={{ uri: product?.image }} style={{ width: 70, height: 70, borderRadius: 100, resizeMode: 'contain' }} />
            </View>
            <View style={{ marginTop: 10, flex: 1 }}>
                <Text numberOfLines={2} style={{ textAlign: 'center' }}>{product?.title}</Text>
                <View style={{ marginTop: 10 }} />
                <Text numberOfLines={1} style={{ textAlign: 'center' }}>{product?.price}</Text>
            </View>
            <View style={{ flexDirection: 'row', backgroundColor: '#b3d9ff', borderRadius: 100, paddingHorizontal: 15, paddingVertical: 5, alignItems: 'center', justifyContent: 'center' }}>
                <View>
                    <Image source={imgReq.cartIcon} style={[styles.headerIcon, { width: 15, height: 15 }]} />
                </View>
                <View style={{ marginLeft: 5, flex: 1 }}>
                    <Text style={{ textAlign: 'center', color: 'white', }}>{'Add to Cart'}</Text>
                </View>
            </View>
        </View>
    )
})

export default ProductList;