import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Login() {
  const router = useRouter();
  return (
    <View>
      <Image source= {require('./../assets/images/login.jpg')} style={{width: '100%', height: 500}} />

      <View style={styles.container}>
        
        <Text style={{
            fontSize: 40,
            fontFamily: 'outfit-bold',
            textAlign: 'center',
          }}>AI Travel Planner</Text>


          <Text style={{
            fontSize: 16,
            fontFamily: 'outfit',
            textAlign: 'center',
            color: "#7B7B7B",
          }}>Discover your next adventure effortlessly.Personalized iternaties at your fingerTips. Travel smarter with AI Driven Insights</Text>
      </View>


      <TouchableOpacity style={styles.button}
        onPress={() => router.push('auth/sign-in')}>
        <Text style={{ color: '#fff',
        fontFamily: 'outfit-bold',
        fontSize: 18,
        textAlign: 'center'
         }}>Sign in with Google</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        marginTop: 20,
        borderTopRightRadius: 30,
        borderTopLeftRadius: 30,
        padding: 30,
    },
    button: {
        backgroundColor: '#000',
        padding: 15,
        borderRadius: 10,
        marginTop: 20,
        marginHorizontal: 20,
        rounded: 10,
    }
})