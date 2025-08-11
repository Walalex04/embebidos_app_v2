import { useEffect, useState } from "react";
import { View, Text, Image} from "react-native";
import { props_widget } from "../../types/widget";
import { ICONS_WIDGET } from "../../services/icons";
import { style_home } from "./Widget.style";



export const Widget = ({type_icon}: props_widget) => {
    const [value, setValue] = useState("0");

    console.log("en el wisget");
    /*
    useEffect(()=>{
        console.log("enviando el request");
        const fetchData = async ()=> {
            try{
                const response = await fetch("http://192.168.100.154");
                const data = await response.json();
                console.log(data);
                //setValue(data.oxigen) if type_icon === 'TEMPERATURE'
                if(type_icon === 'TEMPERATURE'){
                    setValue(data.Temperatura + " C");
                }else if(type_icon === 'HUMIDITY'){
                    setValue(data.Humedad + " % ");
                }else if(type_icon === 'CO2'){
                    setValue(data.CO2 + "ppm");
                }
            }catch(err){
                console.log(err);
            }
        };

        fetchData();
        const intervalId = setInterval(fetchData, 180000);

        return ()=> clearInterval(intervalId);
    }, [type_icon]);

    */
    return(
        <View style={style_home.widget_st}>
            <View style={style_home.container_image}>
                <Image style={style_home.icond_widget} source={ICONS_WIDGET[type_icon]} />
            </View>
            
            <Text style={style_home.text_style}>{value}</Text>
        </View>
    );
}

