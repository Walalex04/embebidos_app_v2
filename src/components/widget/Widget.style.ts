
import { StyleSheet } from 'react-native';

export const style_home = StyleSheet.create({
  container_root: {
        flex: 9,
        padding: 20,
        backgroundColor: '#131925',//'#080c32',
        shadowOpacity: 0.2,
        shadowRadius: 3,
        paddingTop: 30,
    },

    //WIDGETS
    cointainer_widgets: {
        flexDirection: 'column'
    },

    widget_st:{
        padding: 30,
        backgroundColor: "#FF6F61",
        borderRadius: 30,
        marginTop: 25,
        flexDirection: "row",
        justifyContent: 'space-evenly',
        alignItems: 'center'
    },

    text_style:{
        color: "#000",
        textAlign: "left",
        flex: 1,
        fontSize: 35,
        fontStyle: 'italic'
    },
    container_image:{
        flex: 1
    },

    icond_widget:{
        width: 60,
        height: 60
    },

    // SCHEDULE

    container_schedule: {
        margin: 10,
        borderRadius: 10,
        backgroundColor: "#232935",
        padding: 20,
        marginTop: 25,
        
    },

    container_columns: {
        flexDirection: "row",
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: "#404757",
        paddingBottom: 10,
        marginTop: 20
    }
});