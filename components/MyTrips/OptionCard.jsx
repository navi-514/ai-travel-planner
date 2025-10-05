import { Text, View } from 'react-native'

export default function OptionCard({option, selectedOption}) {
  return (
    <View
    style={[{
        padding:25,
       display:'flex',
         flexDirection:'row',
         justifyContent:'space-between',
        backgroundColor:'#f5f5f5',
        borderRadius:10,
    },selectedOption?.id === option?.id&&{borderWidth: 3}]}>
        <View>
      <Text
      style={{
        fontSize:16,
        fontFamily:'outfit-medium',
      }}
      >{option?.title}</Text>
        <Text
        style={{
            fontSize:14,
            fontFamily:'outfit',
            color:'#555',
            marginTop:5,
        }}
        >{option?.desc}</Text>
      </View>
      <Text style={{
        fontSize:30,
      }}
      >{option?.icon}</Text>
    </View>
  )
}