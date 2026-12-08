import {
  Alert,
  Button,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";

export default function Index() {
  const [showGreeting, setShowGreeting] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.decorativeOrbOne} />
        <View style={styles.decorativeOrbTwo} />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Відкрита для навчання та проєктів</Text>
            </View>

            <View style={styles.profileHeader}>
              <View style={styles.avatarRing}>
                <View style={styles.avatar}>
                  <Image
                    source={require("../../assets/images/diana-profile.jpg")}
                    style={styles.avatarImage}
                  />
                </View>
              </View>

              <View style={styles.profileText}>
                <Text style={styles.title}>Діана Присяжнюк</Text>
                <Text style={styles.subtitle}>Frontend розробниця-початківець</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.about}>
              <Text style={styles.sectionLabel}>ПРО МЕНЕ</Text>
              <Text style={styles.aboutText}>
                Створюю сучасні та зручні інтерфейси. Вивчаю JavaScript,
                TypeScript і React Native, перетворюючи ідеї на практичні
                цифрові рішення.
              </Text>
            </View>

            <View style={styles.tagsSection}>
              <Text style={styles.sectionLabel}>МОЇ ТЕХНОЛОГІЇ</Text>
              <View style={styles.tags}>
                {["JavaScript", "TypeScript", "TSX", "React Native"].map(
                  (tag, index) => (
                    <View
                      key={tag}
                      style={[
                        styles.tag,
                        index % 2 === 0 ? styles.tagPurple : styles.tagPink,
                      ]}
                    >
                      <Text
                        style={[
                          styles.tagText,
                          index % 2 === 0 ? styles.tagTextPurple : styles.tagTextPink,
                        ]}
                      >
                        {tag}
                      </Text>
                    </View>
                  ),
                )}
              </View>
            </View>

            <View style={styles.buttons}>
              <View style={styles.standardButtonShadow}>
                <View
                  style={[
                    styles.standardButtonFrame,
                    Platform.OS === "ios" && styles.standardButtonFrameIos,
                  ]}
                >
                  <Button
                    title={isLiked ? "♥ Вподобано" : "♡ Вподобати"}
                    color={isLiked ? "#b64d82" : "#563769"}
                    onPress={() => setIsLiked((current) => !current)}
                  />
                </View>
              </View>

              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.primaryButton}
                onPress={() =>
                  Alert.alert(
                    "Звʼязок",
                    "Рада познайомитися! Напишіть мені: papernutcracker@gmail.com",
                  )
                }
              >
                <Text style={styles.primaryButtonText}>Зв&apos;язатися зі мною</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.secondaryButton}
                onPress={() => setShowGreeting((current) => !current)}
              >
                <Text style={styles.secondaryButtonText}>
                  {showGreeting ? "Сховати привітання" : "Показати привітання"}
                </Text>
              </TouchableOpacity>

              {showGreeting && (
                <View style={styles.greetingBox}>
                  <Text style={styles.greetingText}>
                    Привіт! Дякую за відвідування мого портфоліо.
                  </Text>
                </View>
              )}
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f1efff",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f7f6ff",
  },
  decorativeOrbOne: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#ddd6fe",
    top: -95,
    right: -75,
  },
  decorativeOrbTwo: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#fde2f2",
    bottom: -80,
    left: -65,
  },
  scrollView: {
    width: "100%",
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  card: {
    alignSelf: "center",
    width: "100%",
    maxWidth: 420,
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#ebe8f8",
    borderRadius: 28,
    borderWidth: 1,
    padding: 22,
    shadowColor: "#4c4191",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 10,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#f4f1ff",
    borderRadius: 20,
    marginBottom: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#34c759",
    marginRight: 7,
  },
  statusText: {
    color: "#716b92",
    fontSize: 12,
    fontWeight: "600",
  },
  profileHeader: {
    width: "100%",
    alignItems: "center",
  },
  avatarRing: {
    width: 104,
    height: 104,
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#ede9fe",
    borderRadius: 52,
    borderWidth: 6,
    marginBottom: 14,
  },
  avatar: {
    width: 86,
    height: 86,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#7667ed",
    borderRadius: 43,
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  profileText: {
    alignItems: "center",
  },
  title: {
    color: "#25223a",
    fontSize: 27,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    color: "#7b75a1",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
    textAlign: "center",
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#efedf7",
    marginVertical: 20,
  },
  about: {
    width: "100%",
    backgroundColor: "#faf9ff",
    borderColor: "#eeebfa",
    borderRadius: 16,
    marginBottom: 16,
    padding: 16,
  },
  sectionLabel: {
    color: "#9a94b7",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  aboutText: {
    color: "#514d68",
    fontSize: 14,
    lineHeight: 21,
  },
  tagsSection: {
    width: "100%",
    marginBottom: 18,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  tagPurple: {
    backgroundColor: "#eeeafd",
  },
  tagPink: {
    backgroundColor: "#fdeaf4",
  },
  tagText: {
    fontSize: 13,
    fontWeight: "600",
  },
  tagTextPurple: {
    color: "#6553b8",
  },
  tagTextPink: {
    color: "#b64d82",
  },
  buttons: {
    width: "100%",
    gap: 12,
  },
  standardButtonShadow: {
    borderRadius: 14,
    shadowColor: "#76548b",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  standardButtonFrame: {
    backgroundColor: "#563769",
    borderRadius: 14,
    overflow: "hidden",
    paddingVertical: 4,
  },
  standardButtonFrameIos: {
    backgroundColor: "#f0edff",
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: "#7667ed",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: "#7667ed",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 5,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryButton: {
    alignItems: "center",
    backgroundColor: "transparent",
    borderColor: "#dcd7fa",
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  secondaryButtonText: {
    color: "#6553b8",
    fontSize: 16,
    fontWeight: "700",
  },
  greetingBox: {
    alignItems: "center",
    backgroundColor: "#f4f1ff",
    borderColor: "#ddd7fb",
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  greetingText: {
    color: "#6553b8",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
});
