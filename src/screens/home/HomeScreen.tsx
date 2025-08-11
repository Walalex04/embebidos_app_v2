import { View, Text, ScrollView } from "react-native";
import {Widget} from '../../components/widget/Widget'
import { style_home } from "../../components/widget/Widget.style";
import { Schedule } from "../../components/schedule/Schedule";
function HomeScreen(){

    return(
        <ScrollView style={style_home.container_root}>
            <View style={style_home.cointainer_widgets}>
                    
                <Widget type_icon="TEMPERATURE"></Widget>
                <Widget type_icon="HUMIDITY"></Widget>
                <Widget type_icon="CO2"></Widget>
                    
            </View>
            <Schedule></Schedule>
        </ScrollView>

    );
}


export default HomeScreen;