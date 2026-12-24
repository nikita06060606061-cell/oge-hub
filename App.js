import React from "react";
import { SafeAreaView, StyleSheet, ActivityIndicator, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { WebView } from "react-native-webview";
import { Asset } from "expo-asset";

export default function App() {
  const [htmlUri, setHtmlUri] = React.useState(null);
  React.useEffect(() => {
    let active = true;
    Asset.loadAsync(require("./assets/oge-hub.html"))
      .then(([asset]) => { if (active) setHtmlUri(asset.localUri || asset.uri); })
      .catch((error) => console.warn("Не удалось загрузить ОГЭ HUB:", error));
    return () => { active = false; };
  }, []);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      {htmlUri ? <WebView source={{ uri: htmlUri }} style={styles.webview}
        originWhitelist={["*"]} javaScriptEnabled domStorageEnabled
        allowFileAccess allowUniversalAccessFromFileURLs
        setSupportMultipleWindows={false} startInLoadingState /> :
        <View style={styles.loading}><ActivityIndicator size="large" /></View>}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  webview: { flex: 1 },
  loading: { flex: 1, alignItems: "center", justifyContent: "center" }
});
