import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation, useRouter } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, ToastAndroid, TouchableOpacity, View } from 'react-native';
import { auth } from '../../../configs/FirebaseConfig';

export default function SignUp() {
  const navigation = useNavigation();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  useEffect(() => {
    navigation.setOptions({ 
      headerShown: false 

    })
  }, []);

const OnCreateAccount = () => {
  if(!email || !password || !fullName)
  {
    ToastAndroid.show("Please fill all the details", ToastAndroid.LONG);
    return;
  }
  createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    console.log(user);
    router.replace('/mytrip');
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorMessage, errorCode);
    // ..
  });
}
  
  return (
    <View
    style={{
      padding: 20,
      paddingTop: 60,
    }}>
      <TouchableOpacity onPress={() => router.back()}>
      <Ionicons name="arrow-back-sharp" size={24} color="black" />
      </TouchableOpacity>
      <Text 
      style={{
        fontSize: 30,
        fontFamily: 'outfit-bold',
        marginTop: 20,
      }}>Create New Account</Text>
      

      {/* Full Name Input */}
      
            <View>
              <Text style={{
                fontSize: 16,
                fontFamily: 'outfit-bold',
                marginTop: 20,
                marginBottom: 10,
              }}>Full Name</Text>
              <TextInput 
              style={styles.input}
              placeholder='Enter your Full Name' 
              onChangeText={(value) =>setFullName(value)}
              />
            </View>

      {/* Email Input */}
      
            <View>
              <Text style={{
                fontSize: 16,
                fontFamily: 'outfit-bold',
                marginTop: 20,
                marginBottom: 10,
              }}>Email</Text>
              <TextInput 
              style={styles.input}
              placeholder='Enter your email'
               onChangeText={(value) =>setEmail(value)}
               />

            </View>
      
          {/*Password Input Field*/}
          
            <View>
              <Text style={{
                fontSize: 16,
                fontFamily: 'outfit-bold',
                marginTop: 20,
                marginBottom: 10,
              }}>Password</Text>
              <TextInput 
              secureTextEntry={true}
              style={styles.input}
              placeholder='Enter Password'
               onChangeText={(value) =>setPassword(value)} />
              
            </View>
      
 <TouchableOpacity onPress={OnCreateAccount}
      
       style={{
        backgroundColor: '#000',
        padding: 15,
        borderRadius: 10,
        marginTop: 40,
        marginHorizontal: 20,
        rounded: 10,
      }}>
        <Text style={{
          color: '#fff',
          fontSize: 16,
          fontFamily: 'outfit',
          textAlign: 'center',
        }}>Create Account</Text>
      </TouchableOpacity>


{/*Create Account Button*/}

      <TouchableOpacity
      onPress={() => router.replace('auth/sign-in')}
       style={{
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 20,
        marginTop: 20,
        borderWidth: 2,
        marginHorizontal: 20,
        rounded: 10,
      }}>
        <Text style={{
          color: '#000',
          fontSize: 16,
          fontFamily: 'outfit',
          textAlign: 'center',
          
        }}>Sign In</Text>
      </TouchableOpacity>
      
    </View>
  )
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#C4C4C4',
    padding: 15,
    borderRadius: 10,
    fontFamily: 'outfit',
  }
})
