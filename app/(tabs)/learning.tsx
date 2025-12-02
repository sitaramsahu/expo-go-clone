import { StyleSheet } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Collapsible } from "@/components/ui/collapsible";
import { Fonts } from "@/constants/theme";
import { Image } from "expo-image";

export default function TabLearningScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#EFEFEF", dark: "#222" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-expo-logo.png")}
          style={styles.headerImage}
          contentFit="contain"
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={{ fontFamily: Fonts.rounded }}>
          Expo Learning
        </ThemedText>
      </ThemedView>

      <ThemedText type="subtitle">
        Improve your React Native + Expo skills with short guides.
      </ThemedText>

      <Collapsible title="📘 Expo Basics">
        <ThemedText>
          Learn how Expo works, how bundling works, and how to run on Android,
          iOS and Web.
        </ThemedText>
      </Collapsible>

      <Collapsible title="📂 File-Based Routing">
        <ThemedText>
          Expo Router lets you create screens by using folders and file names.
        </ThemedText>
      </Collapsible>

      <Collapsible title="🎨 UI Components">
        <ThemedText>
          Learn how to use Themed components, icons, buttons, and styling.
        </ThemedText>
      </Collapsible>

      <Collapsible title="⚡ Animations">
        <ThemedText>
          Build smooth animations using react-native-reanimated.
        </ThemedText>
      </Collapsible>

      <Collapsible title="🖼️ Assets & Images">
        <ThemedText>
          Handle local images, SVGs, and remote assets easily in Expo.
        </ThemedText>
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    height: 175,
    width: "100%",
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
