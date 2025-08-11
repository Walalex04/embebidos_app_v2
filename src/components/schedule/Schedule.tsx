import { useState, useEffect} from "react";
import { View, Text} from "react-native";
import { style_home } from "../widget/Widget.style";
import { ScheduleItem } from "../../types/schedule";


export const Schedule = ()=>{

    const [scheduleData, setScheduleData] = useState<ScheduleItem[]>([]);
    /*
    useEffect(() => {
        fetch('http://192.168.100.154/task') // ← Reemplaza con tu URL real
            .then(response => response.json())
             .then((data: { [key: string]: Tarea }) => {
                // Transformamos el objeto en un array
                console.log(data);
                    const transformed = Object.values(data).map(entry => {
                        return {
                            time: entry.datos.time,
                            activity: entry.datos.tipoTarea
                            };
                        });
     

                setScheduleData(transformed);
            })
            .catch(error => console.error('Error fetching schedule:', error));
    }, []);
    */

/*
    {scheduleData.map((item, index) => (
                    <View key={index} style={style_home.container_columns}>
                        <Text style={{ color: "#FFF", flex: 0.2, fontSize: 15, paddingRight: 30 }}>{item.time}</Text>
                        <Text style={{ color: "#FFF", flex: 1, fontSize: 15 }}>{item.activity}</Text>
                    </View>
                ))}
*/
    return(
        <View style={{marginBottom: 40}}>
            <Text style={{
                marginTop: 20,
                textAlign: 'center',
                fontSize: 20,
                color: "#e1e1e1",
                borderBottomWidth: 1,
                paddingBottom: 15,
                borderBottomColor: "#e1e1e1",
                fontWeight: 'bold'
                
            }}>Daily Schedule</Text>
            <View style={style_home.container_schedule}>
            
                {scheduleData.map((item, index) => (
                    <View key={index} style={style_home.container_columns}>
                        <Text style={{ color: "#FFF", flex: 0.2, fontSize: 15, paddingRight: 30 }}>{item.time}</Text>
                        <Text style={{ color: "#FFF", flex: 1, fontSize: 15 }}>{item.activity}</Text>
                    </View>
                ))}
                
            </View>
        </View>
        
    );
    
};
