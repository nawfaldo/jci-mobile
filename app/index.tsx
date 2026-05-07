import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Pressable,
  Animated,
  Dimensions,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Svg, Circle, Path, G, Defs, LinearGradient as SvgLinearGradient, Stop, Rect } from "react-native-svg";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

// ─── Animated counter hook ───────────────────────────────────────────────────
function useCountUp(target: number, duration: number = 1500) {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const displayValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: target,
      duration,
      useNativeDriver: false,
    }).start();

    const listener = animatedValue.addListener(({ value }) => {
      displayValue.setValue(Math.floor(value));
    });

    return () => animatedValue.removeListener(listener);
  }, [target]);

  return displayValue;
}

// ─── Leaf icon SVG ───────────────────────────────────────────────────────────
function LeafIcon({ size = 24, color = "#4ade80" }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.7C7.14 19.87 7.64 20 8.16 20C12.54 20 15.81 16.73 17.35 14.53C19.9 10.83 20 8 20 8C20 8 18.17 8 17 8Z"
        fill={color}
        opacity={0.2}
      />
      <Path
        d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.7C7.14 19.87 7.64 20 8.16 20C12.54 20 15.81 16.73 17.35 14.53C19.9 10.83 20 8 20 8C20 8 18.17 8 17 8ZM8.16 18C7.93 18 7.71 17.97 7.5 17.93L9.9 12.2C10.19 13.42 9.72 15.08 8.94 16.37C8.55 17.01 8.16 18 8.16 18Z"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M12 4C12 4 8 2 4 2C4 6 6 10 12 10"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.6}
      />
    </Svg>
  );
}

// ─── Tree icon SVG ───────────────────────────────────────────────────────────
function TreeIcon({ size = 24, color = "#4ade80" }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2L7 9H10L6 16H10L5 22H19L14 16H18L14 9H17L12 2Z"
        fill={color}
        opacity={0.15}
      />
      <Path
        d="M12 2L7 9H10L6 16H10L5 22H19L14 16H18L14 9H17L12 2Z"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// ─── CO2 cloud icon ──────────────────────────────────────────────────────────
function CO2Icon({ size = 24, color = "#86efac" }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19.35 10.04C18.67 6.59 15.64 4 12 4C9.11 4 6.6 5.64 5.35 8.04C2.34 8.36 0 10.91 0 14C0 17.31 2.69 20 6 20H19C21.76 20 24 17.76 24 15C24 12.36 21.95 10.22 19.35 10.04Z"
        fill={color}
        opacity={0.12}
      />
      <Path
        d="M19.35 10.04C18.67 6.59 15.64 4 12 4C9.11 4 6.6 5.64 5.35 8.04C2.34 8.36 0 10.91 0 14C0 17.31 2.69 20 6 20H19C21.76 20 24 17.76 24 15C24 12.36 21.95 10.22 19.35 10.04Z"
        stroke={color}
        strokeWidth={1.2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

// ─── Stat Card Component ─────────────────────────────────────────────────────
function StatCard({
  icon,
  value,
  unit,
  label,
  gradientColors,
  delay = 0,
}: {
  icon: React.ReactNode;
  value: string;
  unit: string;
  label: string;
  gradientColors: [string, string];
  delay?: number;
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    const timeout = setTimeout(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();
    }, delay);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
        flex: 1,
      }}
    >
      <View
        className="rounded-3xl p-5 overflow-hidden"
        style={{
          backgroundColor: gradientColors[0],
          borderWidth: 1,
          borderColor: gradientColors[1],
        }}
      >
        {/* Icon badge */}
        <View
          className="w-12 h-12 rounded-2xl items-center justify-center mb-4"
          style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
        >
          {icon}
        </View>

        {/* Value */}
        <View className="flex-row items-baseline mb-1">
          <Text
            className="text-white font-bold"
            style={{ fontSize: 36, lineHeight: 40 }}
          >
            {value}
          </Text>
          <Text
            className="text-white/60 font-medium ml-1"
            style={{ fontSize: 14 }}
          >
            {unit}
          </Text>
        </View>

        {/* Label */}
        <Text className="text-white/50 font-medium" style={{ fontSize: 13 }}>
          {label}
        </Text>
      </View>
    </Animated.View>
  );
}

// ─── Circular Progress Ring ──────────────────────────────────────────────────
function ProgressRing({
  progress,
  size = 120,
  strokeWidth = 8,
}: {
  progress: number;
  size?: number;
  strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 20000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size} style={{ position: "absolute" }}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(74, 222, 128, 0.08)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#4ade80"
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          transform={`rotate(-90, ${size / 2}, ${size / 2})`}
          opacity={0.8}
        />
      </Svg>
      <View className="items-center">
        <Text className="text-white font-bold" style={{ fontSize: 28 }}>
          {progress}%
        </Text>
        <Text className="text-white/40" style={{ fontSize: 11 }}>
          goal reached
        </Text>
      </View>
    </View>
  );
}

// ─── Main Screen ─────────────────────────────────────────────────────────────
export default function ImpactScreen() {
  const headerFade = useRef(new Animated.Value(0)).current;
  const headerSlide = useRef(new Animated.Value(-20)).current;
  const ctaFade = useRef(new Animated.Value(0)).current;
  const ctaSlide = useRef(new Animated.Value(20)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Header animation
    Animated.parallel([
      Animated.timing(headerFade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(headerSlide, {
        toValue: 0,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // CTA animation (delayed)
    setTimeout(() => {
      Animated.parallel([
        Animated.timing(ctaFade, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.spring(ctaSlide, {
          toValue: 0,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();
    }, 800);

    // Pulse animation for avatar ring
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View className="flex-1" style={{ backgroundColor: "#052e16" }}>
      <SafeAreaView className="flex-1">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          {/* ─── Header Section ──────────────────────── */}
          <Animated.View
            className="px-6 pt-6 pb-2"
            style={{
              opacity: headerFade,
              transform: [{ translateY: headerSlide }],
            }}
          >
            {/* Avatar + Greeting Row */}
            <View className="flex-row items-center mb-6">
              <Animated.View
                style={{
                  transform: [{ scale: pulseAnim }],
                  borderRadius: 30,
                  padding: 3,
                  borderWidth: 2,
                  borderColor: "#4ade80",
                }}
              >
                <View
                  className="w-14 h-14 rounded-full items-center justify-center"
                  style={{ backgroundColor: "rgba(74, 222, 128, 0.15)" }}
                >
                  <Text className="text-2xl">🌿</Text>
                </View>
              </Animated.View>

              <View className="ml-4 flex-1">
                <Text className="text-white/50 font-medium" style={{ fontSize: 13 }}>
                  welcome back
                </Text>
                <Text className="text-white font-bold" style={{ fontSize: 20 }}>
                  eco warrior
                </Text>
              </View>

              {/* Notification bell */}
              <Pressable
                className="w-11 h-11 rounded-full items-center justify-center"
                style={{ backgroundColor: "rgba(74, 222, 128, 0.08)" }}
              >
                <Text style={{ fontSize: 18 }}>🔔</Text>
              </Pressable>
            </View>

            {/* Impact Title */}
            <View className="mb-2">
              <Text className="text-white/40 uppercase tracking-widest font-semibold" style={{ fontSize: 11 }}>
                your impact
              </Text>
              <Text className="text-white font-bold mt-1" style={{ fontSize: 28, lineHeight: 34 }}>
                thank you for{"\n"}
                <Text style={{ color: "#4ade80" }}>making a difference</Text>
              </Text>
            </View>
          </Animated.View>

          {/* ─── Progress Ring ───────────────────────── */}
          <View className="items-center py-6">
            <ProgressRing progress={73} size={140} strokeWidth={10} />
          </View>

          {/* ─── Stat Cards ──────────────────────────── */}
          <View className="px-6 flex-row gap-3 mb-6">
            <StatCard
              icon={<CO2Icon size={26} color="#86efac" />}
              value="1"
              unit="ton"
              label="carbon removed"
              gradientColors={["rgba(22, 101, 52, 0.5)", "rgba(74, 222, 128, 0.15)"]}
              delay={200}
            />
            <StatCard
              icon={<TreeIcon size={26} color="#4ade80" />}
              value="100"
              unit="trees"
              label="planted"
              gradientColors={["rgba(22, 101, 52, 0.5)", "rgba(74, 222, 128, 0.15)"]}
              delay={400}
            />
          </View>

          {/* ─── Impact Timeline ─────────────────────── */}
          <Animated.View
            className="px-6 mb-6"
            style={{
              opacity: ctaFade,
              transform: [{ translateY: ctaSlide }],
            }}
          >
            <View
              className="rounded-3xl p-5"
              style={{
                backgroundColor: "rgba(22, 101, 52, 0.3)",
                borderWidth: 1,
                borderColor: "rgba(74, 222, 128, 0.1)",
              }}
            >
              <Text className="text-white/40 uppercase tracking-widest font-semibold mb-4" style={{ fontSize: 11 }}>
                recent activity
              </Text>

              {/* Timeline items */}
              {[
                { emoji: "🌱", text: "5 trees planted in Borneo", time: "2 days ago" },
                { emoji: "💨", text: "0.3t carbon offset", time: "1 week ago" },
                { emoji: "🌳", text: "Rainforest restoration", time: "2 weeks ago" },
              ].map((item, index) => (
                <View
                  key={index}
                  className="flex-row items-center py-3"
                  style={{
                    borderBottomWidth: index < 2 ? 1 : 0,
                    borderBottomColor: "rgba(74, 222, 128, 0.06)",
                  }}
                >
                  <View
                    className="w-10 h-10 rounded-xl items-center justify-center mr-3"
                    style={{ backgroundColor: "rgba(74, 222, 128, 0.1)" }}
                  >
                    <Text style={{ fontSize: 18 }}>{item.emoji}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-medium" style={{ fontSize: 14 }}>
                      {item.text}
                    </Text>
                    <Text className="text-white/30" style={{ fontSize: 12 }}>
                      {item.time}
                    </Text>
                  </View>
                  <LeafIcon size={16} color="rgba(74, 222, 128, 0.3)" />
                </View>
              ))}
            </View>
          </Animated.View>

          {/* ─── CTA Button ──────────────────────────── */}
          <Animated.View
            className="px-6"
            style={{
              opacity: ctaFade,
              transform: [{ translateY: ctaSlide }],
            }}
          >
            <Pressable
              className="rounded-2xl py-5 items-center overflow-hidden"
              style={({ pressed }) => ({
                backgroundColor: pressed ? "#16a34a" : "#22c55e",
                transform: [{ scale: pressed ? 0.97 : 1 }],
                shadowColor: "#4ade80",
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.3,
                shadowRadius: 16,
                elevation: 12,
              })}
            >
              <View className="flex-row items-center gap-2">
                <TreeIcon size={22} color="#052e16" />
                <Text
                  className="font-bold tracking-wide"
                  style={{ fontSize: 16, color: "#052e16" }}
                >
                  Plant a Tree
                </Text>
              </View>
              <Text
                className="mt-1 font-medium"
                style={{ fontSize: 12, color: "rgba(5, 46, 22, 0.6)" }}
              >
                help recover the planet 🌍
              </Text>
            </Pressable>

            {/* Footer text */}
            <Text
              className="text-center mt-4"
              style={{ fontSize: 12, color: "rgba(74, 222, 128, 0.25)" }}
            >
              every tree makes a difference
            </Text>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
