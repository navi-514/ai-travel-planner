import { useNavigation, useRouter } from 'expo-router';
import { useContext, useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SelectBudgetList } from '../../constants/options';
import { CreateTripContext } from '../../context/CreateTripContext';
import OptionCard from './../../components/MyTrips/OptionCard';

export default function SelectBudget() {
    const navigation = useNavigation();
    const router = useRouter();
    const [selectedOption, setSelectedOption] = useState();
    const {tripData, setTripData} = useContext(CreateTripContext); // adjust this if coming from context or props

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTransparent: true,
      headerTitle: '',
    });
  }, []);
    useEffect(() => {
        selectedOption&&setTripData({
            ...tripData,
            budget: selectedOption?.title
        });
    }, [selectedOption]);
        const onClickContinue = () => {
            if(!selectedOption){
                alert("Please select a budget");
                return;
            }
            router.push('/create-trip/review-trip');
        }
  return (
    <View
    style= {{
        paddingTop: 75,
        padding: 25,
        backgroundColor: '#fff',
        height: '100%',

    }}>
      <Text
      style= {{
        fontSize: 24,
        fontWeight: '600',
        fontFamily: 'outfit-bold',
        marginTop: 25,
      }}
      >Budget</Text>

      <View>
        <Text
        style= {{
            marginTop: 10,
            fontSize: 20,
            fontWeight: '400',
            fontFamily: 'outfit-regular',
            color: '#6b7280',
        }}
        >Select your budget here</Text>

        <FlatList
        data={SelectBudgetList}
        renderItem={({item, index}) =>(
        <TouchableOpacity style={{marginVertical:10}}
        onPress={() => setSelectedOption(item)}
        >
            <OptionCard option={item}
            selectedOption={selectedOption}
            />
            </TouchableOpacity>
  )}
    />
        
      </View>
      <TouchableOpacity
              onPress={() => onClickContinue()}
              style={{
                padding: 15,
                backgroundColor: '#000',
                borderRadius: 10,
                marginTop: 20,
              }}
            >
              <Text
                style={{
                  color: '#fff',
                  fontSize: 16,
                  fontFamily: 'outfit-medium',
                  textAlign: 'center',
                }}
              >
                Continue
              </Text>
            </TouchableOpacity>
    </View>
  )
}