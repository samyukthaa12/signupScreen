import React from "react";
import {View, Text, StyleSheet} from "react-native";

const WelcomeScreen = ({ route }) => {
    const { name } = route.params;
    return(
        <View style={styles.container}>
            <Text style={styles.text}>
                Welcome, {name}
            </Text>
        </View>
    );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center"
  },

  text:{
    fontSize:30,
    fontWeight:"bold"
  }
});