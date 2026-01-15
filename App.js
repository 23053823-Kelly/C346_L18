import React,{useState,useEffect} from 'react';
import { FlatList, StatusBar, Text, TextInput, View, Image } from 'react-native';

//Exercise 1C create a new  variable named   originalData
let originalData=[];

const App = () => {
    const [myData, setMyData] = useState([]);

    //Exercise 1B -add useEffect()
    useEffect(()=>{
        //Exercise 1A Add fetch()
        const myurl="https://zooappwebservice.onrender.com/allzooinfo"
        fetch(myurl)
            .then((response) => {
                return response.json();
            })
            .then((myJson) => {
                setMyData(myJson);
                originalData=myJson;
            })
    },[]);

    const FilterData=(text)=>{
        if (text!=''){
            let myFilterData=originalData.filter((item)=>
                item.animal_name.toLowerCase().includes(text.toLowerCase())
            );
            setMyData(myFilterData);
        }
        else{
            setMyData(originalData);
        }
    }

    const renderItem = ({item, index}) => {
        return (
            <View style={{
                borderWidth:1 ,
                padding:10,
                margin:10,
                flexDirection:'row',
                alignItems:'center'
            }}>
                <View style={{ flex:1 }}>
                    <Text style={{ fontSize:23, fontWeight:'bold' }}>
                        {item.animal_name}
                    </Text>
                    <Text style={{ marginTop:5 }}>
                        {item.animal_description}
                    </Text>
                </View>

                <Image
                    source={{ uri: item.animal_pic }}
                    style={{ width:200, height:250 }}
                    resizeMode="contain"
                />
            </View>
        );
    };

    return (
        <View>
            <StatusBar/>
            <Text>Search Animal:</Text>
            <TextInput
                style={{borderWidth:1, margin:10, padding:5}}
                onChangeText={(text) => {FilterData(text)}}
            />
            <Text style={{fontSize:22, textAlign:'center', margin:10, fontWeight:'bold'}}>
                Zoo Animal List
            </Text>
            <FlatList data={myData} renderItem={renderItem} />
        </View>
    );
}

export default App;

