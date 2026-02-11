import { Image } from "expo-image";
import { ScrollView, StyleSheet, View, Text } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>

      <View style={styles.container}>
        <Image
          source={require("@/assets/images/olivia.png")}
          style={styles.image}
          contentFit="cover"
        />
        <Text style={styles.name}>Olivia Karissa</Text>
        <Text>00000093508</Text>
      </View>

      <View style={styles.container}>
        <Image
          source={require("@/assets/images/eunho.png")}
          style={styles.image}
          contentFit="cover"
        />
        <Text style={styles.name}>Do Eunho</Text>
        <Text>00000106034</Text>
      </View>

      <View style={styles.container}>
        <Image
          source={require("@/assets/images/bamby.png")}
          style={styles.image}
          contentFit="cover"
        />
        <Text style={styles.name}>Chae Bonggu</Text>
        <Text>00000094627</Text>
      </View>

      <View style={styles.container}>
        <Image
          source={require("@/assets/images/yejun.png")}
          style={styles.image}
          contentFit="cover"
        />
        <Text style={styles.name}>John Smith</Text>
        <Text>0000086741</Text>
      </View>

      <View style={styles.container}>
        <Image
          source={require("@/assets/images/hamin.png")}
          style={styles.image}
          contentFit="cover"
        />
        <Text style={styles.name}>Yoo Hamin</Text>
        <Text>0000011382</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    backgroundColor: "#ffffff",   
    paddingTop: 70,
    paddingBottom: 20,
  },
  container: {
    alignItems: "center",
    marginBottom: 30, 
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 8,
  },
  name: {
    fontWeight: "bold",
  },
});
