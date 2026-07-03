import React,{useState} from "react";
import { TouchableOpacity, Text, View, TextInput, StyleSheet } from 'react-native';


const SignupScreen = ({navigation}) => {

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [errors, setErrors] = useState({});

const validate = () => { 
    let temp = {};

    // Name
    if (!name.trim()) {
      temp.name = "Name is required";
    } else if (name.trim().length < 3) {
      temp.name = "Name must be at least 3 characters";
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      temp.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      temp.email = "Enter a valid email";
    }

    // Password
    const passwordRegex = /^(?=.*\d).{8,}$/;

    if (!password) {
      temp.password = "Password is required";
    } else if (!passwordRegex.test(password)) {
      temp.password =
        "Password must be at least 8 characters and contain 1 number";
    }

    // Confirm Password
    if (!confirmPassword) {
      temp.confirmPassword = "Confirm Password is required";
    } else if (confirmPassword !== password) {
      temp.confirmPassword = "Passwords do not match";
    }

    setErrors(temp);

    return Object.keys(temp).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
        navigation.navigate("Welcome", {name: name});
    };
  }


return (
    <View style={styles.container}>
        <Text style={styles.heading}>Create Account</Text>

        {/* name */}
        <TextInput
        placeholder="Enter Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      {errors.name && <Text style={styles.error}>{errors.name}</Text>}

      {/* email */}
      <TextInput
        placeholder="Enter Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {errors.email && <Text style={styles.error}>{errors.email}</Text>}

      {/* password */}
      <TextInput
        placeholder="Enter Password"
        style={styles.input}
        value={password}
        secureTextEntry
        onChangeText={setPassword}
      />
      {errors.password && (
        <Text style={styles.error}>{errors.password}</Text>)}

{/* confirm password */}
<TextInput
        placeholder="Confirm Password"
        style={styles.input}
        value={confirmPassword}
        secureTextEntry
        onChangeText={setConfirmPassword}
      />
      {errors.confirmPassword && (
        <Text style={styles.error}>{errors.confirmPassword}</Text>)}

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>
    </View>
);
};

export default SignupScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    padding: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  input: {
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
    backgroundColor: "#FFFFFF",
    marginTop: 10,
  },

  error: {
    color: "red",
    marginTop: 5,
    marginBottom: 5,
    fontSize: 13,
  },

  button: {
    backgroundColor: "#4F46E5",
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});