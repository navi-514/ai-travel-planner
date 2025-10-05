import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation, useRouter } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, ToastAndroid, TouchableOpacity, View } from 'react-native';
import { auth } from '../../../configs/FirebaseConfig';
export default function SignIn() {
  const navigation = useNavigation();
  const router = useRouter();

  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  useEffect(() => {
    navigation.setOptions({ 
      headerShown: false 

    })
  }, [])

  const OnSignIn = () => {
    if(!email || !password)
    {
      ToastAndroid.show("Please Enter required details", ToastAndroid.LONG);
      return;
    }
    signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    router.replace('/mytrip');
    console.log(user)
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorMessage, errorCode);
    if(errorCode === 'auth/invalid-credential')
    {
      ToastAndroid.show("Invalid Credentials", ToastAndroid.LONG);
    }
  });
  }

  return (
    <View style={{
      padding: 20,
      marginTop: 60,
      paddingTop: 60,
      height: '100%'
    }}>
      <TouchableOpacity onPress={() => router.back()}>
      <Ionicons name="arrow-back-sharp" size={24} color="black" />
      </TouchableOpacity>
      <Text style={{
        fontSize: 28,
        fontFamily: 'outfit-bold',
        marginTop: 20,
       
      }}>Let's sign you in</Text>

      <Text style={{
        fontSize: 20,
        fontFamily: 'outfit',
        marginTop: 10,
        color: "#7B7B7B",
      }}>Welcome Back</Text>

      <Text style={{
        fontSize: 20,
        fontFamily: 'outfit',
        marginTop: 5,
        color: "#7B7B7B",
      }}>You've been missed!</Text>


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
        onChangeText={(value) =>setEmail(value)}
        placeholder='Enter your email' />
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
        onChangeText={(value) =>setPassword(value)}
        placeholder='Enter Password' />
      </View>


 /*Sign In Button*/
      <TouchableOpacity onPress={OnSignIn}
      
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
        }}>Sign In</Text>
      </TouchableOpacity>


 /*Create Account Button*/

      <TouchableOpacity
      onPress={() => router.replace('auth/sign-up')}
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
          
        }}>Create Account</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  input: {
    padding: 15,
    backgroundColor: '#fff',
    borderWidth: 5,
    borderRadius: 10,
  }
});
